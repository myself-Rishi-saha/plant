import * as LocalAuthentication from 'expo-local-authentication'
import * as Styled from './Security.styles'

import React, { useEffect, useState } from 'react'
import { Alert, ScrollView, Switch as ReactNativeSwitch } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { Ionicons } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from 'src/components/Elements/Button'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'

export const Security = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'Security'>) => {
  const insets = useSafeAreaInsets()
  const [rememberMe, setRememberMe] = useState(true)
  const [faceIdEnabled, setFaceIdEnabled] = useState(false)
  const [biometricIdEnabled, setBiometricIdEnabled] = useState(true)

  useEffect(() => {
    let active = true
    const loadSecuritySettings = async () => {
      try {
        const [rememberVal, faceVal, bioVal] = await Promise.all([
          AsyncStorage.getItem('rememberMe'),
          AsyncStorage.getItem('isFaceIdEnabled'),
          AsyncStorage.getItem('isBiometricsEnabled'),
        ])
        if (!active) return
        if (rememberVal !== null) setRememberMe(rememberVal !== 'false')
        if (faceVal !== null) setFaceIdEnabled(faceVal === 'true')
        if (bioVal !== null) setBiometricIdEnabled(bioVal === 'true')
      } catch (err) {
        console.log(err)
      }
    }
    loadSecuritySettings()
    return () => {
      active = false
    }
  }, [])

  const handleToggleRememberMe = (val: boolean) => {
    setRememberMe(val)
    AsyncStorage.setItem('rememberMe', val ? 'true' : 'false').catch(() => {})
  }

  const handleToggleFaceId = (val: boolean) => {
    setFaceIdEnabled(val)
    AsyncStorage.setItem('isFaceIdEnabled', val ? 'true' : 'false').catch(
      () => {}
    )
  }

  const handleToggleBiometric = (val: boolean) => {
    setBiometricIdEnabled(val)
    AsyncStorage.setItem('isBiometricsEnabled', val ? 'true' : 'false').catch(
      () => {}
    )
  }

  const handleChangePin = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync()
      if (hasHardware) {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Verify your identity to update your Planton PIN',
          cancelLabel: 'Cancel',
        })
        if (result.success) {
          Alert.alert(
            'Planton Security',
            'Your security PIN verification succeeded.'
          )
        }
        return
      }
    } catch {
      // Fallback when simulator/device has no biometric hardware
    }
    Alert.alert(
      'Change PIN',
      'PIN protection is managed through your device security settings.'
    )
  }

  return (
    <Styled.SafeContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: 24 + insets.bottom,
          gap: 24,
        }}
      >
        <Styled.SwitchContainer>
          <Styled.SwitchLabel>Remember me</Styled.SwitchLabel>
          <ReactNativeSwitch
            trackColor={{
              false: theme.darkColors.dark3,
              true: theme.primary[500],
            }}
            thumbColor={theme.other.white}
            ios_backgroundColor={theme.darkColors.dark3}
            value={rememberMe}
            onValueChange={handleToggleRememberMe}
          />
        </Styled.SwitchContainer>

        <Styled.SwitchContainer>
          <Styled.SwitchLabel>Face ID</Styled.SwitchLabel>
          <ReactNativeSwitch
            trackColor={{
              false: theme.darkColors.dark3,
              true: theme.primary[500],
            }}
            thumbColor={theme.other.white}
            ios_backgroundColor={theme.darkColors.dark3}
            value={faceIdEnabled}
            onValueChange={handleToggleFaceId}
          />
        </Styled.SwitchContainer>

        <Styled.SwitchContainer>
          <Styled.SwitchLabel>Biometric ID</Styled.SwitchLabel>
          <ReactNativeSwitch
            trackColor={{
              false: theme.darkColors.dark3,
              true: theme.primary[500],
            }}
            thumbColor={theme.other.white}
            ios_backgroundColor={theme.darkColors.dark3}
            value={biometricIdEnabled}
            onValueChange={handleToggleBiometric}
          />
        </Styled.SwitchContainer>

        <Styled.NavRow
          activeOpacity={0.7}
          onPress={() =>
            Alert.alert(
              'Google Authenticator',
              'Two-factor authentication with Google Authenticator can be linked to your Planton account.'
            )
          }
        >
          <Styled.SwitchLabel>Google Authenticator</Styled.SwitchLabel>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={theme.primary[500]}
          />
        </Styled.NavRow>

        <Styled.ButtonsGroup>
          <Button variant="secondary" onPress={handleChangePin}>
            Change PIN
          </Button>
          <Button
            variant="secondary"
            onPress={() => {
              const parent = navigation.getParent()
              parent?.navigate('ResetPassword')
            }}
          >
            Change Password
          </Button>
        </Styled.ButtonsGroup>
      </ScrollView>
    </Styled.SafeContainer>
  )
}
