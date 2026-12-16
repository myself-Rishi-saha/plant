import express, { NextFunction, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import Stripe from 'stripe'
import { env } from './config/env'
import { supabaseAdmin } from './config/supabase'
import { requireAuth } from './middleware/auth'

const app = express()

const stripe = env.hasStripeConfig ? new Stripe(env.stripeSecretKey) : null

interface CartItem {
  id: number
  quantity: number
}

interface ProductRow {
  id: number
  name: string | null
  price: number | string | null
  sold_amount: number | null
}

interface OrderRow {
  id: number
  user_id: string
  product_id: number | null
  quantity: number
  status: string
  created_at: string
}

const ORDER_STATUS_TRANSITIONS: Record<string, string> = {
  Active: 'Completed',
}

function parsePositiveInt(raw: unknown): number | null {
  if (typeof raw !== 'string' && typeof raw !== 'number') {
    return null
  }
  const num = Number(raw)
  if (!Number.isInteger(num) || num <= 0) {
    return null
  }
  return num
}

function normalizeCartItems(rawProducts: unknown): CartItem[] {
  if (!Array.isArray(rawProducts)) {
    return []
  }

  return rawProducts
    .map((entry) => {
      if (!entry || typeof entry !== 'object') return null
      const record = entry as Record<string, unknown>
      const id = Number(record.id)
      const quantity = Math.floor(Number(record.quantity))
      if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(quantity) || quantity <= 0) {
        return null
      }
      return { id, quantity }
    })
    .filter((item): item is CartItem => item !== null)
}

app.use(helmet())
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: env.corsOrigin !== '*',
  })
)

// Stripe webhook requires the raw unparsed request body for signature verification
app.post(
  '/api/payments/webhook',
  express.raw({ type: 'application/json' }),
  async (req: Request, res: Response): Promise<void> => {
    if (!stripe || !env.hasStripeConfig) {
      res.status(503).json({
        error:
          'Stripe is not configured. Set STRIPE_SECRET_KEY in environment variables.',
      })
      return
    }

    if (!env.stripeWebhookSecret) {
      res.status(503).json({
        error:
          'Stripe webhook verification is not configured. Set STRIPE_WEBHOOK_SECRET in environment variables.',
      })
      return
    }

    if (!supabaseAdmin) {
      res.status(503).json({
        error:
          'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
      })
      return
    }

    const signature = req.headers['stripe-signature']
    if (typeof signature !== 'string' || !signature) {
      res.status(400).json({ error: 'Missing stripe-signature header.' })
      return
    }

    let event: Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(
        req.body as Buffer,
        signature,
        env.stripeWebhookSecret
      )
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Invalid webhook signature.'
      console.error('[webhook] Signature verification failed:', message)
      res.status(400).json({ error: `Webhook Error: ${message}` })
      return
    }

    try {
      if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        const userId = paymentIntent.metadata?.user_id
        const purpose = paymentIntent.metadata?.purpose || 'cart'
        const amountCents =
          paymentIntent.amount_received || paymentIntent.amount || 0
        const amountDollars = Number((amountCents / 100).toFixed(2))

        if (!userId) {
          console.warn(
            `[webhook] payment_intent.succeeded (${paymentIntent.id}) missing user_id metadata.`
          )
          res.status(200).json({
            received: true,
            ignored: true,
            reason: 'Missing user_id metadata',
          })
          return
        }

        if (purpose === 'top_up') {
          await handleTopUpSucceeded(userId, amountDollars)
        } else {
          await handleCartPaymentSucceeded(userId, amountDollars)
        }
      }

      res.status(200).json({ received: true })
    } catch (err) {
      console.error('[webhook] Failed to process event:', err)
      res.status(500).json({ error: 'Failed to process Stripe webhook event.' })
    }
  }
)

app.use(express.json())

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    service: 'planton-backend',
    timestamp: new Date().toISOString(),
  })
})

app.post(
  '/api/payments/create-intent',
  requireAuth,
  async (req: Request, res: Response): Promise<void> => {
    if (!supabaseAdmin) {
      res.status(503).json({
        error:
          'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
      })
      return
    }

    const user = req.user!
    const body = (req.body ?? {}) as {
      purpose?: string
      type?: string
      amount?: unknown
      shippingTypeId?: unknown
    }

    const rawPurpose = body.purpose ?? body.type ?? 'cart'
    if (rawPurpose !== 'cart' && rawPurpose !== 'top_up') {
      res.status(400).json({
        error: 'Invalid payment purpose. Expected "cart" or "top_up".',
      })
      return
    }

    const purpose: 'cart' | 'top_up' = rawPurpose

    try {
      let amountCents = 0
      const metadata: Record<string, string> = {
        user_id: user.id,
        purpose,
      }

      if (purpose === 'top_up') {
        const numericAmount = Number(body.amount)
        if (!Number.isFinite(numericAmount) || numericAmount < 0.5) {
          res.status(400).json({
            error: 'Top-up amount must be a valid number of at least 0.50 USD.',
          })
          return
        }
        amountCents = Math.round(numericAmount * 100)
      } else {
        const { data: cartRow, error: cartError } = await supabaseAdmin
          .from('carts')
          .select('products')
          .eq('user_id', user.id)
          .maybeSingle()

        if (cartError) {
          console.error('[payments] Failed to fetch cart:', cartError)
          res.status(500).json({ error: 'Failed to load user cart.' })
          return
        }

        const cartItems = normalizeCartItems(cartRow?.products)
        if (cartItems.length === 0) {
          res.status(400).json({ error: 'Your cart is empty.' })
          return
        }

        const productIds = Array.from(
          new Set(cartItems.map((item) => Number(item.id)))
        )

        const { data: products, error: productsError } = await supabaseAdmin
          .from('products')
          .select('id, name, price')
          .in('id', productIds)

        if (productsError) {
          console.error('[payments] Failed to fetch products:', productsError)
          res.status(500).json({ error: 'Failed to load cart products.' })
          return
        }

        const priceMap = new Map<number, number>()
        for (const product of (products ?? []) as ProductRow[]) {
          priceMap.set(product.id, Number(product.price ?? 0))
        }

        let totalDollars = 0
        for (const item of cartItems) {
          const price = priceMap.get(Number(item.id))
          if (price === undefined || !Number.isFinite(price) || price < 0) {
            res.status(400).json({
              error: `Product ${item.id} in cart is unavailable or has an invalid price.`,
            })
            return
          }
          totalDollars += price * item.quantity
        }

        if (
          body.shippingTypeId !== undefined &&
          body.shippingTypeId !== null
        ) {
          const shippingId = parsePositiveInt(String(body.shippingTypeId))
          if (!shippingId) {
            res.status(400).json({ error: 'Invalid shippingTypeId.' })
            return
          }

          const { data: shippingType, error: shippingError } =
            await supabaseAdmin
              .from('shippingTypes')
              .select('id, price')
              .eq('id', shippingId)
              .maybeSingle()

          if (shippingError) {
            console.error(
              '[payments] Failed to fetch shipping type:',
              shippingError
            )
            res.status(500).json({ error: 'Failed to load shipping type.' })
            return
          }

          if (!shippingType) {
            res.status(400).json({ error: 'Selected shipping type not found.' })
            return
          }

          totalDollars += Number(shippingType.price ?? 0)
          metadata.shipping_type_id = String(shippingId)
        }

        amountCents = Math.round(totalDollars * 100)
        if (amountCents < 50) {
          res.status(400).json({
            error: 'Order total must be at least 0.50 USD.',
          })
          return
        }
      }

      if (!stripe || !env.hasStripeConfig) {
        res.status(503).json({
          error:
            'Stripe is not configured on the server. Set STRIPE_SECRET_KEY in environment variables to create payment intents.',
        })
        return
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountCents,
        currency: 'usd',
        automatic_payment_methods: { enabled: true },
        metadata,
      })

      res.status(200).json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        purpose,
      })
    } catch (err) {
      console.error('[payments] Error creating payment intent:', err)
      res.status(500).json({ error: 'Failed to create payment intent.' })
    }
  }
)

app.get(
  '/api/orders/:id',
  requireAuth,
  async (req: Request, res: Response): Promise<void> => {
    if (!supabaseAdmin) {
      res.status(503).json({
        error:
          'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
      })
      return
    }

    const orderId = parsePositiveInt(req.params.id)
    if (!orderId) {
      res.status(400).json({ error: 'Invalid order ID.' })
      return
    }

    try {
      const { data: order, error } = await supabaseAdmin
        .from('orders')
        .select('*, product:products(*)')
        .eq('id', orderId)
        .maybeSingle()

      if (error) {
        console.error('[orders] Failed to fetch order:', error)
        res.status(500).json({ error: 'Failed to fetch order.' })
        return
      }

      if (!order) {
        res.status(404).json({ error: 'Order not found.' })
        return
      }

      if (order.user_id !== req.user!.id) {
        res.status(403).json({
          error: 'Forbidden: you do not have access to this order.',
        })
        return
      }

      res.status(200).json({ order })
    } catch (err) {
      console.error('[orders] Unexpected error fetching order:', err)
      res.status(500).json({ error: 'Failed to fetch order.' })
    }
  }
)

app.post(
  '/api/orders/:id/advance-status',
  requireAuth,
  async (req: Request, res: Response): Promise<void> => {
    if (!supabaseAdmin) {
      res.status(503).json({
        error:
          'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
      })
      return
    }

    const orderId = parsePositiveInt(req.params.id)
    if (!orderId) {
      res.status(400).json({ error: 'Invalid order ID.' })
      return
    }

    try {
      const { data: order, error: fetchError } = await supabaseAdmin
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle<OrderRow>()

      if (fetchError) {
        console.error('[orders] Failed to fetch order:', fetchError)
        res.status(500).json({ error: 'Failed to fetch order.' })
        return
      }

      if (!order) {
        res.status(404).json({ error: 'Order not found.' })
        return
      }

      if (order.user_id !== req.user!.id) {
        res.status(403).json({
          error: 'Forbidden: you do not have access to this order.',
        })
        return
      }

      const nextStatus = ORDER_STATUS_TRANSITIONS[order.status]
      if (!nextStatus) {
        res.status(400).json({
          error: `Order cannot be advanced from status "${order.status}".`,
          order,
        })
        return
      }

      const { data: updatedOrder, error: updateError } = await supabaseAdmin
        .from('orders')
        .update({ status: nextStatus })
        .eq('id', orderId)
        .eq('user_id', req.user!.id)
        .select('*, product:products(*)')
        .single()

      if (updateError) {
        console.error('[orders] Failed to advance order status:', updateError)
        res.status(500).json({ error: 'Failed to advance order status.' })
        return
      }

      res.status(200).json({ order: updatedOrder })
    } catch (err) {
      console.error('[orders] Unexpected error advancing order status:', err)
      res.status(500).json({ error: 'Failed to advance order status.' })
    }
  }
)

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found.' })
})

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server] Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error.' })
})

async function handleTopUpSucceeded(
  userId: string,
  amountDollars: number
): Promise<void> {
  if (!supabaseAdmin) return

  const { data: balanceRow, error: balanceFetchError } = await supabaseAdmin
    .from('balances')
    .select('id, balance')
    .eq('user_id', userId)
    .maybeSingle()

  if (balanceFetchError) {
    throw balanceFetchError
  }

  const currentBalance = Number(balanceRow?.balance ?? 0)
  const newBalance = Number((currentBalance + amountDollars).toFixed(2))

  const { error: upsertError } = await supabaseAdmin
    .from('balances')
    .upsert({ user_id: userId, balance: newBalance }, { onConflict: 'user_id' })

  if (upsertError) {
    throw upsertError
  }

  const { error: txError } = await supabaseAdmin.from('transactions').insert({
    user_id: userId,
    name: 'Top Up Wallet',
    type: 'Top Ups',
    amount: amountDollars,
    icon: 'wallet',
  })

  if (txError) {
    throw txError
  }
}

async function handleCartPaymentSucceeded(
  userId: string,
  amountDollars: number
): Promise<void> {
  if (!supabaseAdmin) return

  const { data: cartRow, error: cartError } = await supabaseAdmin
    .from('carts')
    .select('products')
    .eq('user_id', userId)
    .maybeSingle()

  if (cartError) {
    throw cartError
  }

  const cartItems = normalizeCartItems(cartRow?.products)
  if (cartItems.length === 0) {
    console.warn(
      `[webhook] Cart for user ${userId} was already empty when payment_intent.succeeded arrived.`
    )
    return
  }

  const ordersToInsert = cartItems.map((item) => ({
    user_id: userId,
    product_id: Number(item.id),
    quantity: item.quantity,
    status: 'Active',
  }))

  const { error: ordersError } = await supabaseAdmin
    .from('orders')
    .insert(ordersToInsert)

  if (ordersError) {
    throw ordersError
  }

  const productIds = Array.from(new Set(cartItems.map((item) => Number(item.id))))
  const { data: products, error: productsError } = await supabaseAdmin
    .from('products')
    .select('id, sold_amount')
    .in('id', productIds)

  if (productsError) {
    throw productsError
  }

  const soldMap = new Map<number, number>()
  for (const product of (products ?? []) as Pick<
    ProductRow,
    'id' | 'sold_amount'
  >[]) {
    soldMap.set(product.id, Number(product.sold_amount ?? 0))
  }

  for (const item of cartItems) {
    const pid = Number(item.id)
    const nextSoldAmount = (soldMap.get(pid) ?? 0) + item.quantity
    soldMap.set(pid, nextSoldAmount)

    const { error: soldUpdateError } = await supabaseAdmin
      .from('products')
      .update({ sold_amount: nextSoldAmount })
      .eq('id', pid)

    if (soldUpdateError) {
      throw soldUpdateError
    }
  }

  const { error: txError } = await supabaseAdmin.from('transactions').insert({
    user_id: userId,
    name: 'Order',
    type: 'Orders',
    amount: amountDollars,
    icon: 'shopping',
  })

  if (txError) {
    throw txError
  }

  const { error: clearCartError } = await supabaseAdmin
    .from('carts')
    .update({ products: [] })
    .eq('user_id', userId)

  if (clearCartError) {
    throw clearCartError
  }
}

app.listen(env.port, () => {
  console.log(
    `[planton-backend] Listening on port ${env.port} (${env.nodeEnv})`
  )
})

export default app
