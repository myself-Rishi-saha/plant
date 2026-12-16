import * as Styled from './Login.styles'

import {
  AppleIcon,
  AuthFooterPrompt,
  FacebookIcon,
  GoogleIcon,
  OrContinueWith,
} from '../components/AuthShared'
import { EmailLogin, SocialLogin } from 'src/api/auth'
import { KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import {
  SocialButton,
  SocialButtons,
  StyledSignupWrap,
} from '../CreateAccount/CreateAccount.styles'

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

export const Login = ({ navigation }) => {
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
    const { error } = await EmailLogin({
      email,
      password,
      rememberMe,
    })
    if (error) {
      setError('password', { type: 'custom', message: error.message })
      setError('email', { type: 'custom', message: '' })
    }
    setLoading(false)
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
            <Styled.Title>Login to Your Account</Styled.Title>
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
                placeholder="Password"
                type="password"
                inputProps={{
                  textContentType: 'password',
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
                disabled={loading}
                loading={loading}
                enableShadow
                onPress={handleSubmit(onFormSubmit)}
              >
                Sign in
              </Button>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ResetMethod')}
              >
                <Styled.GreenText>Forgot the password?</Styled.GreenText>
              </TouchableOpacity>
            </Styled.Form>

            <Styled.StyledOtherMethods>
              <OrContinueWith />
              <SocialButtons>
                <SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'facebook' })}
                >
                  <FacebookIcon />
                </SocialButton>
                <SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'google' })}
                >
                  <GoogleIcon />
                </SocialButton>
                <SocialButton
                  activeOpacity={0.8}
                  onPress={() => SocialLogin({ provider: 'apple' })}
                >
                  <AppleIcon />
                </SocialButton>
              </SocialButtons>
            </Styled.StyledOtherMethods>
          </Styled.MainContent>

          <StyledSignupWrap>
            <AuthFooterPrompt
              prompt="Don't have an account?"
              actionLabel="Sign up"
              onPress={() => navigation.navigate('CreateAccount')}
            />
          </StyledSignupWrap>
        </Styled.Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
