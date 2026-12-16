import AsyncStorage from '@react-native-async-storage/async-storage'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import React, { useEffect, useRef, useState } from 'react'
import { Text } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { setUserPin } from 'src/api/security'
import { Button } from 'src/components/Elements/Button'
import { theme } from 'src/styles/theme'
import { NumericKeypad } from './NumericKeypad'
import * as Styled from './SetupSecurity.styles'

const PIN_LENGTH = 4

type CreateNewPINRouteParams = {
  CreateNewPIN:
    | {
        isChangePin?: boolean
      }
    | undefined
}

export const CreateNewPIN = () => {
  const navigation = useNavigation<any>()
  const route = useRoute<RouteProp<CreateNewPINRouteParams, 'CreateNewPIN'>>()
  const insets = useSafeAreaInsets()
  const isChangePin = Boolean(route.params?.isChangePin)

  const [pin, setPin] = useState('')
  const [saving, setSaving] = useState(false)
  const [pinError, setPinError] = useState<string | null>(null)
  const [revealedIndex, setRevealedIndex] = useState<number | null>(null)
  const revealTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current) {
        clearTimeout(revealTimeoutRef.current)
      }
    }
  }, [])

  const handleDigitPress = (digit: string) => {
    if (pin.length >= PIN_LENGTH || saving) return
    const nextIndex = pin.length
    setPin((prev) => (prev.length < PIN_LENGTH ? prev + digit : prev))
    setPinError(null)
    setRevealedIndex(nextIndex)

    if (revealTimeoutRef.current) {
      clearTimeout(revealTimeoutRef.current)
    }
    revealTimeoutRef.current = setTimeout(() => {
      setRevealedIndex(null)
    }, 500)
  }

  const handleBackspacePress = () => {
    if (saving) return
    if (revealTimeoutRef.current) {
      clearTimeout(revealTimeoutRef.current)
    }
    setRevealedIndex(null)
    setPinError(null)
    setPin((prev) => prev.slice(0, -1))
  }

  const handleContinue = async () => {
    if (pin.length < PIN_LENGTH || saving) return
    setSaving(true)
    setPinError(null)
    try {
      await setUserPin(pin)
      await AsyncStorage.setItem('planton_pin_code', pin)
      if (isChangePin) {
        navigation.goBack()
      } else {
        navigation.navigate('SetFingerprint')
      }
    } catch (err: any) {
      setPinError(err?.message || 'Unable to save PIN. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const activeBoxIndex =
    revealedIndex !== null
      ? revealedIndex
      : pin.length < PIN_LENGTH
      ? pin.length
      : -1

  return (
    <Styled.ScreenContainer>
      <StatusBar style="light" />
      <Styled.PinBody>
        <Styled.Subtitle>
          Add a PIN number to make your account{'\n'}more secure.
        </Styled.Subtitle>

        <Styled.PinRow>
          {Array.from({ length: PIN_LENGTH }).map((_, index) => {
            const char = pin[index]
            const isFilled = index < pin.length
            const isActive = index === activeBoxIndex

            return (
              <Styled.PinBox key={`pin-box-${index}`} isActive={isActive}>
                {isFilled ? (
                  revealedIndex === index ? (
                    <Styled.PinDigit>{char}</Styled.PinDigit>
                  ) : (
                    <Styled.PinDot />
                  )
                ) : null}
              </Styled.PinBox>
            )
          })}
        </Styled.PinRow>
        {pinError && (
          <Text style={{ color: theme.status.error, fontSize: 13 }}>
            {pinError}
          </Text>
        )}
      </Styled.PinBody>

      <Styled.PinContinueWrap>
        <Button
          disabled={pin.length < PIN_LENGTH || saving}
          loading={saving}
          enableShadow={pin.length === PIN_LENGTH}
          onPress={handleContinue}
        >
          Continue
        </Button>
      </Styled.PinContinueWrap>

      <NumericKeypad
        onDigitPress={handleDigitPress}
        onBackspacePress={handleBackspacePress}
        bottomInset={insets.bottom}
      />
    </Styled.ScreenContainer>
  )
}
