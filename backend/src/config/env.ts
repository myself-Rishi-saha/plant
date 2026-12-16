import dotenv from 'dotenv'

dotenv.config()

export interface EnvConfig {
  nodeEnv: string
  port: number
  corsOrigin: string | string[]
  supabaseUrl: string
  supabaseServiceRoleKey: string
  stripeSecretKey: string
  stripeWebhookSecret: string
  hasSupabaseConfig: boolean
  hasStripeConfig: boolean
  hasStripeWebhookConfig: boolean
}

function parsePort(rawPort: string | undefined): number {
  if (!rawPort || rawPort.trim() === '') {
    return 3001
  }
  const parsed = Number(rawPort)
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    console.warn(`[env] Invalid PORT "${rawPort}", falling back to 3001.`)
    return 3001
  }
  return parsed
}

function parseCorsOrigin(rawOrigin: string | undefined): string | string[] {
  if (!rawOrigin || rawOrigin.trim() === '' || rawOrigin.trim() === '*') {
    return '*'
  }
  const origins = rawOrigin
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return origins.length <= 1 ? (origins[0] ?? '*') : origins
}

function validateEnv(): EnvConfig {
  const supabaseUrl = process.env.SUPABASE_URL?.trim() ?? ''
  const supabaseServiceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? ''
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim() ?? ''
  const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? ''

  let validSupabaseUrl = false
  if (supabaseUrl) {
    try {
      const parsed = new URL(supabaseUrl)
      validSupabaseUrl =
        parsed.protocol === 'https:' || parsed.protocol === 'http:'
      if (!validSupabaseUrl) {
        console.warn(
          '[env] SUPABASE_URL must start with http:// or https://.'
        )
      }
    } catch {
      console.warn('[env] SUPABASE_URL is not a valid URL.')
    }
  }

  const hasSupabaseConfig = Boolean(validSupabaseUrl && supabaseServiceRoleKey)
  const hasStripeConfig = Boolean(stripeSecretKey)
  const hasStripeWebhookConfig = Boolean(stripeSecretKey && stripeWebhookSecret)

  const missingRecommended: string[] = []
  if (!supabaseUrl) missingRecommended.push('SUPABASE_URL')
  if (!supabaseServiceRoleKey)
    missingRecommended.push('SUPABASE_SERVICE_ROLE_KEY')

  if (missingRecommended.length > 0) {
    console.warn(
      `[env] Missing Supabase config (${missingRecommended.join(', ')}). /health remains active, but authenticated/database endpoints will return 503 until configured.`
    )
  }

  if (!hasStripeConfig) {
    console.warn(
      '[env] STRIPE_SECRET_KEY is not set. Payment intent creation will return 503 until configured.'
    )
  }
  if (!stripeWebhookSecret) {
    console.warn(
      '[env] STRIPE_WEBHOOK_SECRET is not set. Stripe webhook verification will return 503 until configured.'
    )
  }

  return {
    nodeEnv: process.env.NODE_ENV?.trim() || 'development',
    port: parsePort(process.env.PORT),
    corsOrigin: parseCorsOrigin(process.env.CORS_ORIGIN),
    supabaseUrl,
    supabaseServiceRoleKey,
    stripeSecretKey,
    stripeWebhookSecret,
    hasSupabaseConfig,
    hasStripeConfig,
    hasStripeWebhookConfig,
  }
}

export const env: EnvConfig = validateEnv()
