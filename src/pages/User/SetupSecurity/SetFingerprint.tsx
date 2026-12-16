import { MaterialCommunityIcons } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { StackScreenProps } from '@react-navigation/stack'
import { StatusBar } from 'expo-status-bar'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Loading } from 'src/assets/animations/Loading'
import { Button } from 'src/components/Elements/Button'
import { Modal } from 'src/components/Elements/Modal'
import { UserBottomStackParamList } from 'src/navigators/UserNavigator/UserNavigator.types'
import { theme } from 'src/styles/theme'
import * as Styled from './SetupSecurity.styles'
import { SuccessUserBadge } from './SuccessUserBadge'

export const SetFingerprint = ({
  navigation,
}: StackScreenProps<UserBottomStackParamList, 'SetFingerprint'>) => {
  const [successModalOpen, setSuccessModalOpen] = useState(false)
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current)
      }
    }
  }, [])

  const handleComplete = (enableBiometrics: boolean) => {
    if (successModalOpen) return
    AsyncStorage.setItem(
      'isBiometricsEnabled',
      enableBiometrics ? 'true' : 'false'
    ).catch(() => {})

    setSuccessModalOpen(true)
    redirectTimeoutRef.current = setTimeout(() => {
      setSuccessModalOpen(false)
      navigation.reset({
        index: 0,
        routes: [{ name: 'HomeNav' }],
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
          <SuccessUserBadge />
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

      <Styled.FingerprintBody>
        <Styled.Subtitle>
          Add a fingerprint to make your account{'\n'}more secure.
        </Styled.Subtitle>

        <Styled.FingerprintIconWrap
          activeOpacity={0.8}
          onPress={() => handleComplete(true)}
        >
          <MaterialCommunityIcons
            name="fingerprint"
            size={180}
            color={theme.primary[500]}
          />
        </Styled.FingerprintIconWrap>

        <Styled.Subtitle>
          Please put your finger on the fingerprint{'\n'}scanner to get started.
        </Styled.Subtitle>
      </Styled.FingerprintBody>

      <Styled.DualButtonRow>
        <Styled.HalfButtonSlot>
          <Button
            variant="secondary"
            style={{ minWidth: '100%' }}
            onPress={() => handleComplete(false)}
          >
            Skip
          </Button>
        </Styled.HalfButtonSlot>
        <Styled.HalfButtonSlot>
          <Button
            enableShadow
            shadowProps={{ style: { borderRadius: 100, minWidth: '100%' } }}
            style={{ minWidth: '100%' }}
            onPress={() => handleComplete(true)}
          >
            Continue
          </Button>
        </Styled.HalfButtonSlot>
      </Styled.DualButtonRow>
    </SafeAreaView>
  )
}
