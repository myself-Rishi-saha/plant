import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { env } from './env'

export const supabaseAdmin: SupabaseClient | null = env.hasSupabaseConfig
  ? createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : null

export function getSupabaseAdmin(): SupabaseClient | null {
  return supabaseAdmin
}
