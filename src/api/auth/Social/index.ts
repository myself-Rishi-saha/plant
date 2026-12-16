import { makeRedirectUri, startAsync } from 'expo-auth-session'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { SUPABASE_URL } from '@env'
import { SocialLoginTypes } from './Social.types'
import { supabase } from 'src/utils/supabase'

export const SocialLogin = async ({
  provider,
  rememberMe,
}: SocialLoginTypes) => {
  const redirectUrl = makeRedirectUri({
    path: '/auth/callback',
  })
  const authUrl = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirectUrl}`

  const authResponse = await startAsync({
    authUrl,
    returnUrl: redirectUrl,
  })

  if (
    authResponse.type === 'success' &&
    authResponse.params?.access_token &&
    authResponse.params?.refresh_token
  ) {
    if (typeof rememberMe === 'boolean') {
      await AsyncStorage.setItem('rememberMe', `${rememberMe}`)
    }
    const { data, error } = await supabase.auth.setSession({
      access_token: authResponse.params.access_token,
      refresh_token: authResponse.params.refresh_token,
    })
    return { data, error }
  }

  return {
    data: null,
    error: { message: `Social login ${authResponse.type}` },
  }
}
