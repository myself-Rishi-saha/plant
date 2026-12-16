import { NextFunction, Request, Response } from 'express'
import { User } from '@supabase/supabase-js'
import { supabaseAdmin } from '../config/supabase'

declare global {
  namespace Express {
    interface Request {
      user?: User
    }
  }
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  if (!supabaseAdmin) {
    res.status(503).json({
      error:
        'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
    })
    return
  }

  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Missing or invalid Authorization Bearer token.',
    })
    return
  }

  const token = authHeader.slice('Bearer '.length).trim()
  if (!token) {
    res.status(401).json({
      error: 'Authorization Bearer token is empty.',
    })
    return
  }

  try {
    const { data, error } = await supabaseAdmin.auth.getUser(token)

    if (error || !data.user) {
      res.status(401).json({
        error: 'Invalid or expired authentication token.',
      })
      return
    }

    req.user = data.user
    next()
  } catch (err) {
    console.error('[auth] Unexpected error verifying JWT:', err)
    res.status(500).json({
      error: 'Failed to verify authentication token.',
    })
  }
}
