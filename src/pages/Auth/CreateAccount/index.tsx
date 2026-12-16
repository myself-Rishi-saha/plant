import * as Styled from './CreateAccount.styles'

import {
  AppleIcon,
  AuthFooterPrompt,
  FacebookIcon,
  GoogleIcon,
  OrContinueWith,
} from '../components/AuthShared'
import { EmailSignup, SocialLogin } from 'src/api/auth'
import { KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'

import { Button } from 'src/components/Elements/Button'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { Email } from 'src/assets/svg/Email'
import { Input } from 'src/components/Form/Elements/Inputs/Input'
import { Logo } from 'src/assets/svg/Logo'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { theme } from 'src/styles/theme'
import { useForm } from 'react-hook-form'
import { useHeaderHeight } from '@react-navigation/elements'

export const CreateAccount = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    watch,
  } = useForm()
  const [loading, setLoading] = useState(false)
  const headerHeight = useHeaderHeight()

  const emailValue = watch('email')
  const passwordValue = watch('password')

  const onFormSubmit = async (formData) => {
    const { email, password, rememberMe } = formData
    setLoading(true)
    const { data, error } = await EmailSignup({
      email,
      password,
      rememberMe,
    })
    if (error) {
      setError('password', { type: 'custom', message: error.message })
      setError('email', { type: 'custom', message: '' })
    }
    setLoading(false)
    if (data?.user?.aud) {
      navigation.navigate('Login')
    }
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['bottom']}
    >
      <StatusBar style="light" />
      <KeyboardAvoidingView
        keyboardVerticalOffset={headerHeight}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Styled.Container
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 16,
            paddingBottom: 24,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Styled.MainContent>
            <Logo />
            <Styled.Title>Create Your Account</Styled.Title>
            <Styled.Form>
              <Input
                name="email"
                control={control}
                leftIcon={
                  <Email
                    fill={emailValue ? theme.other.white : theme.greyscale[500]}
                  />
                }
                placeholder="Email"
                inputProps={{
                  keyboardType: 'email-address',
                  autoCapitalize: 'none',
                  textContentType: 'emailAddress',
                }}
                rules={{ required: 'Enter an email' }}
                errors={errors}
              />
              <Input
                name="password"
                control={control}
                leftIcon={
                  <Styled.Lock
                    source={require('src/assets/img/Lock.png')}
                    style={{
                      tintColor: passwordValue
                        ? theme.other.white
                        : theme.greyscale[500],
                    }}
                  />
                }
                type="password"
                placeholder="Password"
                inputProps={{
                  textContentType: 'newPassword',
                }}
                rules={{
                  required: 'Enter a password',
                  minLength: {
                    value: 6,
                    message: 'The minimum length is 6 characters',
                  },
                }}
                errors={errors}
              />
              <Checkbox
                name="rememberMe"
                control={control}
                label="Remember me"
              />
              <Button
                loading={loading}
                disabled={loading}
                enableShadow
                onPress={handleSubmit(onFormSubmit)}
              >
                Sign up
              </Button>
            </Styled.Form>

            <Styled.OtherMethods>
              <OrContinueWith />
              <Styled.SocialButtons>
                <Styled.SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'facebook' })}
                >
                  <FacebookIcon />
                </Styled.SocialButton>
                <Styled.SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'google' })}
                >
                  <GoogleIcon />
                </Styled.SocialButton>
                <Styled.SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'apple' })}
                >
                  <AppleIcon />
                </Styled.SocialButton>
              </Styled.SocialButtons>
            </Styled.OtherMethods>
          </Styled.MainContent>

          <Styled.StyledSignupWrap>
            <AuthFooterPrompt
              prompt="Already have an account?"
              actionLabel="Sign in"
              onPress={() => navigation.navigate('Login')}
            />
          </Styled.StyledSignupWrap>
        </Styled.Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
