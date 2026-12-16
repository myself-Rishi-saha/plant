import { supabase } from 'src/utils/supabase'

const callPinRpc = async (fn: string, args?: Record<string, unknown>) => {
  const { data, error } = await (supabase as any).rpc(fn, args)
  if (error) {
    throw error
  }
  return Boolean(data)
}

export const hasUserPin = async (): Promise<boolean> => {
  return callPinRpc('has_user_pin')
}

export const setUserPin = async (pin: string): Promise<boolean> => {
  return callPinRpc('set_user_pin', { p_pin: pin })
}

export const verifyUserPin = async (pin: string): Promise<boolean> => {
  return callPinRpc('verify_user_pin', { p_pin: pin })
}
