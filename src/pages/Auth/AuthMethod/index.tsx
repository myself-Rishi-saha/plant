import * as Styled from './AuthMethod.styles'

import {
  AppleIcon,
  AuthFooterPrompt,
  FacebookIcon,
  GoogleIcon,
} from '../components/AuthShared'
import React, { useState } from 'react'

import { Button } from 'src/components/Elements/Button'
import { Provider } from '@supabase/supabase-js'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SocialLogin } from 'src/api/auth'
import { StatusBar } from 'expo-status-bar'
import { theme } from 'src/styles/theme'

export const AuthMethod = ({ navigation }) => {
  const [loading, setLoading] = useState(false)

  const handleSocialLogin = async (provider: Provider) => {
    setLoading(true)
    await SocialLogin({ provider })
    setLoading(false)
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['bottom']}
    >
      <StatusBar style="light" />
      <Styled.Container
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 12,
          paddingBottom: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Styled.TopContent>
          <Styled.StyledWindowWithSmoke />
          <Styled.Header>Let&apos;s you in</Styled.Header>
          <Styled.SocialButtonsContainer>
            <Styled.SocialLoginButton
              disabled={loading}
              activeOpacity={0.8}
              onPress={() => handleSocialLogin('facebook')}
            >
              <FacebookIcon />
              <Styled.SocialLoginText>
                Continue with Facebook
              </Styled.SocialLoginText>
            </Styled.SocialLoginButton>
            <Styled.SocialLoginButton
              disabled={loading}
              activeOpacity={0.8}
              onPress={() => handleSocialLogin('google')}
            >
              <GoogleIcon />
              <Styled.SocialLoginText>
                Continue with Google
              </Styled.SocialLoginText>
            </Styled.SocialLoginButton>
            <Styled.SocialLoginButton
              disabled={loading}
              activeOpacity={0.8}
              onPress={() => handleSocialLogin('apple')}
            >
              <AppleIcon />
              <Styled.SocialLoginText>
                Continue with Apple
              </Styled.SocialLoginText>
            </Styled.SocialLoginButton>
          </Styled.SocialButtonsContainer>

          <Styled.DividerWrap>
            <Styled.StyledChoiceSplit />
          </Styled.DividerWrap>

          <Button onPress={() => navigation.navigate('Login')} enableShadow>
            Sign in with password
          </Button>
        </Styled.TopContent>

        <Styled.SignupWrap>
          <AuthFooterPrompt
            prompt="Don't have an account?"
            actionLabel="Sign up"
            onPress={() => navigation.navigate('CreateAccount')}
          />
        </Styled.SignupWrap>
      </Styled.Container>
    </SafeAreaView>
  )
}
