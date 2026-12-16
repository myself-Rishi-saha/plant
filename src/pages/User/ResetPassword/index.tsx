import * as Styled from './ResetPassword.styles'

import { Image, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { Button } from 'src/components/Elements/Button'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { Input } from 'src/components/Form/Elements/Inputs/Input'
import { Loading } from 'src/assets/animations/Loading'
import { Modal } from 'src/components/Elements/Modal'
import { PhoneSuccess } from 'src/assets/svg/PhoneSuccess'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { SuccessShield } from 'src/assets/svg/SuccessShield'
import { theme } from 'src/styles/theme'
import { updateUserInfo } from 'src/api/auth/User'
import { useForm } from 'react-hook-form'
import { useHeaderHeight } from '@react-navigation/elements'

export const ResetPassword = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    watch,
  } = useForm()
  const headerHeight = useHeaderHeight()
  const [successModalOpen, setSuccessModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const passwordValue = watch('password')
  const confirmPasswordValue = watch('confirmPassword')

  const onFormSubmit = async (data) => {
    const { password, confirmPassword, rememberMe } = data
    if (password !== confirmPassword) {
      setError('confirmPassword', {
        type: 'custom',
        message: 'Passwords do not match',
      })
      return
    }

    setLoading(true)
    if (typeof rememberMe === 'boolean') {
      await AsyncStorage.setItem('rememberMe', `${rememberMe}`)
    }
    const { error } = await updateUserInfo({
      password,
    })
    setLoading(false)

    if (error) {
      setError('confirmPassword', { type: 'custom', message: error.message })
      return
    }

    setSuccessModalOpen(true)
    setTimeout(() => {
      setSuccessModalOpen(false)
      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'HomeNav',
          },
        ],
      })
    }, 1500)
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['bottom']}
    >
      <StatusBar style="light" />
      <Modal open={successModalOpen}>
        <Styled.SuccessModal>
          <SuccessShield />
          <Styled.ModalInfo>
            <Styled.ModalTitle>Congratulations!</Styled.ModalTitle>
            <Styled.ModalDescription>
              Your account is ready to use. You will be redirected to the Home
              page in a few seconds..
            </Styled.ModalDescription>
          </Styled.ModalInfo>
          <Loading style={{ width: 100, height: 100 }} />
        </Styled.SuccessModal>
      </Modal>

      <KeyboardAvoidingView
        keyboardVerticalOffset={headerHeight}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Styled.ScreenWrap>
          <Styled.Container
            contentContainerStyle={{
              alignItems: 'center',
              flexGrow: 1,
              justifyContent: 'center',
              paddingTop: 16,
              paddingBottom: 24,
              paddingHorizontal: 24,
              gap: 28,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <PhoneSuccess width={280} height={220} />
            <Styled.Wrapper>
              <Styled.Info>Create Your New Password</Styled.Info>
              <Input
                control={control}
                placeholder="New Password"
                leftIcon={
                  <Image
                    source={require('src/assets/img/Lock.png')}
                    style={{
                      width: 18,
                      height: 19,
                      tintColor: passwordValue
                        ? theme.other.white
                        : theme.greyscale[500],
                    }}
                  />
                }
                type="password"
                inputProps={{
                  textContentType: 'newPassword',
                }}
                rules={{
                  required: 'Enter a new password',
                  minLength: {
                    value: 6,
                    message: 'The minimum length is 6 characters',
                  },
                }}
                errors={errors}
                name="password"
              />
              <Input
                control={control}
                placeholder="Confirm Password"
                leftIcon={
                  <Image
                    source={require('src/assets/img/Lock.png')}
                    style={{
                      width: 18,
                      height: 19,
                      tintColor: confirmPasswordValue
                        ? theme.other.white
                        : theme.greyscale[500],
                    }}
                  />
                }
                type="password"
                inputProps={{
                  textContentType: 'newPassword',
                }}
                rules={{ required: 'Confirm your password' }}
                errors={errors}
                name="confirmPassword"
              />
              <Styled.CheckboxWrap>
                <Checkbox
                  name="rememberMe"
                  control={control}
                  label="Remember me"
                />
              </Styled.CheckboxWrap>
            </Styled.Wrapper>
          </Styled.Container>

          <Styled.FooterButtonWrap>
            <Button
              loading={loading}
              disabled={loading}
              enableShadow
              onPress={handleSubmit(onFormSubmit)}
            >
              Continue
            </Button>
          </Styled.FooterButtonWrap>
        </Styled.ScreenWrap>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
