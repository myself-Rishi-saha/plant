import { ParagraphL } from 'src/styles/utils/typography'

import { Animated } from 'react-native'
import { Button } from 'src/components/Elements/Button'
import { LinearGradient } from 'expo-linear-gradient'
import styled from 'styled-components/native'

export const StyledButton = styled(Button)``

export const ButtonContainer = styled.View`
  padding: 0px 24px 20px 24px;
`

export const DotsContainer = styled.View`
  align-items: center;
  justify-content: center;
  padding-bottom: 24px;
`

export const CarouselWrapper = styled.View`
  flex: 1;
`

export const SlideImageWrapper = styled.View`
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark1};
  align-items: center;
  justify-content: center;
`

export const SlideTextContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 16px 24px 0px 24px;
`

export const WelcomeSlideText = styled.Text`
  font-size: 32px;
  line-height: 40px;
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
  text-align: center;
`

export const WelcomeSlideContainer = styled.View`
  display: flex;
  flex-direction: column;
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const WelcomeDescription = styled.Text`
  ${ParagraphL}
  line-height: 24px;
  font-weight: 500;
  color: ${({ theme }) => theme.greyscale[300]};
  margin-top: 8px;
`

export const Title = styled.Text`
  font-size: 72px;
  line-height: 82px;
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 900;
`

export const WelcomeText = styled.Text`
  font-size: 40px;
  line-height: 48px;
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
`

export const WelcomeInfo = styled(LinearGradient)`
  width: 100%;
  padding: 80px 32px 48px 32px;
  gap: 8px;
  justify-content: flex-end;
  margin-top: auto;
`

export const WelcomeBackground = styled.Image`
  width: 100%;
  height: 100%;
`

export const WelcomeBackgroundContainer = styled.View`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
`

export const WelcomeContainer = styled(Animated.View)`
  display: flex;
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
  z-index: 10000;
  position: absolute;
  bottom: 0;
  height: 100%;
  width: 100%;
`

export const Container = styled.View`
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({ theme }) => theme.darkColors.dark1};
`
