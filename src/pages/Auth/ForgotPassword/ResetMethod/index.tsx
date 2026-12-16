import * as Styled from './ResetMethod.styles'

import { KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'

import { Button } from 'src/components/Elements/Button'
import { Email } from 'src/assets/svg/Email'
import { Input } from 'src/components/Form/Elements/Inputs/Input'
import { LockedPhone } from 'src/assets/svg/LockedPhone'
import { Message } from 'src/assets/svg/Message'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { theme } from 'src/styles/theme'
import { useForm } from 'react-hook-form'
import { useHeaderHeight } from '@react-navigation/elements'

export enum MethodTypes {
  EMAIL,
  SMS,
  PHONE_CHANGE,
}

export enum StageTypes {
  Method,
  Input,
}

export const ResetMethod = ({ navigation }) => {
  const [selectedMethod, setSelectedMethod] = useState<MethodTypes>(
    MethodTypes.SMS
  )
  const [stage, setStage] = useState<StageTypes>(StageTypes.Method)
  const headerHeight = useHeaderHeight()

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm()

  const handleMethodChange = (method: MethodTypes) => {
    setSelectedMethod(method)
  }

  const handleFormSubmit = (data) => {
    const { info } = data
    navigation.navigate('Confirmation', {
      info,
      credentials: info,
      method: selectedMethod,
    })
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
        <Styled.ScreenWrap>
          <Styled.Container
            contentContainerStyle={{
              alignItems: 'center',
              paddingTop: 12,
              paddingBottom: 24,
              gap: 24,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <LockedPhone width={240} height={220} />
            <Styled.Methods>
              <Styled.InfoText>
                {stage === StageTypes.Method
                  ? 'Select which contact details should we use to reset your password'
                  : `Enter the ${
                      selectedMethod === MethodTypes.SMS
                        ? 'phone number'
                        : 'email'
                    } that was linked to your account`}
              </Styled.InfoText>
              {stage === StageTypes.Method ? (
                <>
                  <Styled.MethodButton
                    activeOpacity={0.85}
                    selected={selectedMethod === MethodTypes.SMS}
                    onPress={() => handleMethodChange(MethodTypes.SMS)}
                  >
                    <Styled.MethodIcon>
                      <Styled.IconShadow />
                      <Message />
                    </Styled.MethodIcon>
                    <Styled.MethodInfo>
                      <Styled.MethodText>via SMS:</Styled.MethodText>
                      <Styled.MethodInfoText>
                        +91 987 ******99
                      </Styled.MethodInfoText>
                    </Styled.MethodInfo>
                  </Styled.MethodButton>
                  <Styled.MethodButton
                    activeOpacity={0.85}
                    selected={selectedMethod === MethodTypes.EMAIL}
                    onPress={() => handleMethodChange(MethodTypes.EMAIL)}
                  >
                    <Styled.MethodIcon>
                      <Styled.IconShadow />
                      <Email fill={theme.primary[500]} width={28} height={28} />
                    </Styled.MethodIcon>
                    <Styled.MethodInfo>
                      <Styled.MethodText>via Email:</Styled.MethodText>
                      <Styled.MethodInfoText>
                        and***ley@yourdomain.com
                      </Styled.MethodInfoText>
                    </Styled.MethodInfo>
                  </Styled.MethodButton>
                </>
              ) : (
                <Input
                  placeholder={
                    selectedMethod === MethodTypes.EMAIL
                      ? 'Email'
                      : 'Phone Number'
                  }
                  name="info"
                  control={control}
                  errors={errors}
                  inputProps={{
                    keyboardType:
                      selectedMethod === MethodTypes.EMAIL
                        ? 'email-address'
                        : 'phone-pad',
                    autoCapitalize: 'none',
                  }}
                  rules={{
                    required:
                      selectedMethod === MethodTypes.EMAIL
                        ? 'Enter your email'
                        : 'Enter your phone number',
                  }}
                />
              )}
            </Styled.Methods>
          </Styled.Container>

          <Styled.FooterButtonWrap>
            <Button
              enableShadow
              onPress={async () => {
                if (stage === StageTypes.Method) {
                  return setStage(StageTypes.Input)
                }
                const verifiedFields = await trigger()
                verifiedFields && handleSubmit(handleFormSubmit)()
              }}
            >
              Continue
            </Button>
          </Styled.FooterButtonWrap>
        </Styled.ScreenWrap>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
