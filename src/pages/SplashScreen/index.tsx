import * as Styled from './SplashScreen.styles'

import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { theme } from 'src/styles/theme'

export const SplashScreen = () => {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['top', 'bottom']}
    >
      <StatusBar style="light" />
      <Styled.Container>
        <Styled.LogoWrap>
          <Styled.StyledLogo />
        </Styled.LogoWrap>
        <Styled.LoadingWrap>
          <Styled.StyledLoading style={{ width: 150, height: 150 }} />
        </Styled.LoadingWrap>
      </Styled.Container>
    </SafeAreaView>
  )
}
