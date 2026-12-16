import * as Styled from './Confirmation.styles'

import {
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field'
import { KeyboardAvoidingView, Platform } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import { AuthStackParamList } from 'src/navigators/AuthNavigator/AuthNavigator.types'
import { Button } from 'src/components/Elements/Button'
import { MethodTypes } from '../ResetMethod'
import { NumericKeypad } from 'src/pages/User/SetupSecurity/NumericKeypad'
import { ResetPasswordWithEmail } from 'src/api/auth/Email'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SignInWithOtp } from 'src/api/auth/Phone'
import { StackScreenProps } from '@react-navigation/stack'
import { StatusBar } from 'expo-status-bar'
import { supabase } from 'src/utils/supabase'
import { theme } from 'src/styles/theme'
import { updateUserInfo } from 'src/api/auth/User'
import { useHeaderHeight } from '@react-navigation/elements'

const CELL_COUNT = 6

export const Confirmation = ({
  route,
}: StackScreenProps<AuthStackParamList, 'Confirmation'>) => {
  const { toggleResetPassword } = useContext(AppContext)
  const headerHeight = useHeaderHeight()
  const insets = useSafeAreaInsets()
  const [time, setTime] = useState(60)
  const [value, setValue] = useState('')
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT })
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  })
  const { credentials, method, onConfirmation, info } = route.params

  useEffect(() => {
    let smsCounter: ReturnType<typeof setTimeout>
    if (time > 0) {
      smsCounter = setTimeout(() => {
        setTime(time - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(smsCounter)
    }
  }, [time])

  const resendVerification = async () => {
    if (!time) {
      if (method === MethodTypes.EMAIL) {
        await ResetPasswordWithEmail(credentials)
        setTime(60)
      } else if (method === MethodTypes.SMS) {
        await SignInWithOtp({ phoneNumber: credentials })
        setTime(60)
      } else if (method === MethodTypes.PHONE_CHANGE) {
        await updateUserInfo({ phone: credentials })
        setTime(60)
      }
    }
  }

  useEffect(() => {
    if (method === MethodTypes.EMAIL) {
      ResetPasswordWithEmail(credentials)
    } else if (method === MethodTypes.SMS) {
      SignInWithOtp({ phoneNumber: credentials })
    } else if (method === MethodTypes.PHONE_CHANGE) {
      updateUserInfo({ phone: credentials })
        .then((userInfo) => console.log(userInfo))
        .catch((err) => console.error(err))
    }
  }, [])

  const verifyOtp = async () => {
    let verifyParams
    switch (method) {
      case MethodTypes.EMAIL: {
        verifyParams = {
          email: credentials,
          token: value,
          type: 'recovery',
        }
        break
      }
      case MethodTypes.PHONE_CHANGE: {
        verifyParams = {
          phone: credentials,
          token: value,
          type: 'sms',
        }
        break
      }
      case MethodTypes.SMS: {
        verifyParams = {
          phone: credentials,
          token: value,
          type: 'phone_change',
        }
      }
    }
    const { data, error } = await supabase.auth.verifyOtp(verifyParams)
    if (data?.session?.access_token) {
      toggleResetPassword()
      onConfirmation && onConfirmation(data, error)
    }
  }

  const targetDisplay = info || credentials || ''

  const handleDigitPress = (digit: string) => {
    setValue((prev) => (prev.length < CELL_COUNT ? prev + digit : prev))
  }

  const handleBackspacePress = () => {
    setValue((prev) => prev.slice(0, -1))
  }

  return (
    <Styled.ScreenRoot>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        keyboardVerticalOffset={headerHeight}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Styled.Container>
          <Styled.Wrapper>
            <Styled.ConfirmationText ellipsizeMode="tail">
              Code has been sent to {targetDisplay}
            </Styled.ConfirmationText>
            <Styled.StyledCodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <Styled.TextCellContainer key={index} isFocused={isFocused}>
                  <Styled.TextCell
                    isFocused={isFocused}
                    onLayout={getCellOnLayoutHandler(index)}
                  >
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Styled.TextCell>
                </Styled.TextCellContainer>
              )}
            />
            <Styled.ResendButton
              activeOpacity={0.7}
              onPress={() => resendVerification()}
              disabled={time !== 0}
            >
              {time !== 0 ? (
                <Styled.ConfirmationText>
                  Resend code in{' '}
                  <Styled.GreenConfirmationText>
                    {time}
                  </Styled.GreenConfirmationText>{' '}
                  s
                </Styled.ConfirmationText>
              ) : (
                <Styled.GreenConfirmationText>
                  Resend code
                </Styled.GreenConfirmationText>
              )}
            </Styled.ResendButton>
          </Styled.Wrapper>

          <Styled.VerifyButtonWrap>
            <Button enableShadow onPress={() => verifyOtp()}>
              Verify
            </Button>
          </Styled.VerifyButtonWrap>

          <NumericKeypad
            onDigitPress={handleDigitPress}
            onBackspacePress={handleBackspacePress}
            bottomInset={insets.bottom}
          />
        </Styled.Container>
      </KeyboardAvoidingView>
    </Styled.ScreenRoot>
  )
}
