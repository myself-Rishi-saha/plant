import { ParagraphL, ParagraphM } from 'src/styles/utils/typography'

import { ChoiceSplit } from 'src/components/Elements/ChoiceSplit'
import { WindowWithSmoke } from 'src/assets/svg/WindowWithSmoke'
import styled from 'styled-components/native'

export const SignupButtonText = styled.Text`
  font-weight: 600;
  ${ParagraphM}
  color: ${({ theme }) => theme.primary[500]};
`

export const SignupButton = styled.TouchableOpacity<{ disabled?: boolean }>``

export const SignupText = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[500]};
`

export const SignupWrap = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 8px;
  padding-top: 24px;
  padding-bottom: 8px;
`

export const DividerWrap = styled.View`
  width: 100%;
  padding: 24px 0px;
`

export const StyledChoiceSplit = styled(ChoiceSplit)``

export const SocialLoginText = styled.Text`
  font-weight: 600;
  ${ParagraphL}
  color: ${({ theme }) => theme.other.white};
`

export const SocialLoginButton = styled.TouchableOpacity<{
  disabled?: boolean
}>`
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  width: 100%;
  height: 58px;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.darkColors.dark3};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`

export const SocialButtonsContainer = styled.View`
  width: 100%;
  display: flex;
  gap: 16px;
`

export const StyledWindowWithSmoke = styled(WindowWithSmoke)`
  margin-left: 20px;
`

export const Header = styled.Text`
  font-size: 44px;
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
  margin-top: 20px;
  margin-bottom: 24px;
  text-align: center;
`

export const TopContent = styled.View`
  width: 100%;
  align-items: center;
`

export const Container = styled.ScrollView`
  width: 100%;
  height: 100%;
  padding: 0px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
