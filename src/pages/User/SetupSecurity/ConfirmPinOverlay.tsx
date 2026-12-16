import React, { useEffect, useRef, useState } from 'react'
import { Modal as RNModal, Text, TouchableOpacity, View } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from 'src/components/Elements/Button'
import { theme } from 'src/styles/theme'
import { NumericKeypad } from './NumericKeypad'
import * as Styled from './SetupSecurity.styles'

interface ConfirmPinOverlayProps {
  open: boolean
  subtitle: string
  loading?: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
}

const PIN_LENGTH = 4

/**
 * Full-screen PIN verification overlay matching 46_Dark and 56_Dark.
 */
export const ConfirmPinOverlay = ({
  open,
  subtitle,
  loading = false,
  onClose,
  onConfirm,
}: ConfirmPinOverlayProps) => {
  const insets = useSafeAreaInsets()
  const [pin, setPin] = useState('')
  const [revealIndex, setRevealIndex] = useState<number | null>(null)
  const [pinError, setPinError] = useState<string | null>(null)
  const revealTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (open) {
      setPin('')
      setPinError(null)
      setRevealIndex(null)
    }
    return () => {
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current)
    }
  }, [open])

  const handleDigitPress = (digit: string) => {
    if (pin.length >= PIN_LENGTH || loading) return
    const nextIdx = pin.length
    setPin((prev) => prev + digit)
    setPinError(null)
    setRevealIndex(nextIdx)
    if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current)
    revealTimeoutRef.current = setTimeout(() => setRevealIndex(null), 500)
  }

  const handleBackspace = () => {
    if (!pin.length || loading) return
    setPin((prev) => prev.slice(0, -1))
    setPinError(null)
    setRevealIndex(null)
  }

  const handleSubmit = async () => {
    if (pin.length < PIN_LENGTH || loading) return
    const savedPin = await AsyncStorage.getItem('planton_pin_code')
    if (savedPin && savedPin !== pin) {
      setPinError('Incorrect PIN. Please try again.')
      setPin('')
      return
    }
    await onConfirm()
  }

  const activeIndex = Math.min(pin.length, PIN_LENGTH - 1)

  return (
    <RNModal
      visible={open}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <Styled.ScreenContainer style={{ paddingTop: insets.top }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            paddingHorizontal: 20,
            paddingVertical: 14,
          }}
        >
          <TouchableOpacity onPress={onClose} disabled={loading}>
            <Ionicons name="arrow-back" size={24} color={theme.other.white} />
          </TouchableOpacity>
          <Text
            style={{
              color: theme.other.white,
              fontSize: 22,
              fontWeight: '700',
            }}
          >
            Enter Your PIN
          </Text>
        </View>

        <Styled.PinBody>
          <Styled.Subtitle>{subtitle}</Styled.Subtitle>
          <View style={{ width: '100%', alignItems: 'center', gap: 12 }}>
            <Styled.PinRow>
              {Array.from({ length: PIN_LENGTH }).map((_, index) => {
                const filled = index < pin.length
                const isActive = index === activeIndex && pin.length < PIN_LENGTH
                const showDigit = filled && revealIndex === index
                return (
                  <Styled.PinBox key={index} isActive={isActive}>
                    {showDigit ? (
                      <Styled.PinDigit>{pin[index]}</Styled.PinDigit>
                    ) : filled ? (
                      <Styled.PinDot />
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
          </View>
        </Styled.PinBody>

        <Styled.PinContinueWrap>
          <Button
            loading={loading}
            disabled={pin.length < PIN_LENGTH || loading}
            enableShadow={pin.length === PIN_LENGTH && !loading}
            onPress={handleSubmit}
          >
            Continue
          </Button>
        </Styled.PinContinueWrap>

        <NumericKeypad
          onDigitPress={handleDigitPress}
          onBackspacePress={handleBackspace}
          bottomInset={insets.bottom}
        />
      </Styled.ScreenContainer>
    </RNModal>
  )
}
