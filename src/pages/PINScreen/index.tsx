import * as LocalAuthentication from 'expo-local-authentication'
import * as Styled from './PINScreen.styles'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { LockedPhone } from 'src/assets/svg/LockedPhone'
import React from 'react'

interface Props {
  onPinComplete: () => void
}

export const PINScreen = ({ onPinComplete }: Props) => {
  const togglePin = async () => {
    const enrolled = await LocalAuthentication.isEnrolledAsync()
    if (!enrolled) {
      await AsyncStorage.setItem('isBiometricsEnabled', 'false')
      onPinComplete()
      return
    }
    const { success } = await LocalAuthentication.authenticateAsync({
      cancelLabel: 'Cancel',
      requireConfirmation: true,
    })
    if (success) {
      onPinComplete()
    }
  }

  return (
    <Styled.Container>
      <Styled.Wrap onPress={() => togglePin()}>
        <LockedPhone />
        <Styled.PinButton>Press to enter your PIN</Styled.PinButton>
      </Styled.Wrap>
    </Styled.Container>
  )
}
