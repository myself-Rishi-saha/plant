import { HeadingThree } from 'src/styles/utils/typography'
import { SignupWrap } from '../AuthMethod/AuthMethod.styles'
import styled from 'styled-components/native'

export const SocialButton = styled.TouchableOpacity<{ disabled?: boolean }>`
  width: 88px;
  height: 60px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border: 1px solid ${({ theme }) => theme.darkColors.dark3};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`

export const SocialButtons = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 20px;
`

export const StyledSignupWrap = styled(SignupWrap)`
  padding: 20px 0px 0px 0px;
`

export const OtherMethods = styled.View`
  width: 100%;
  gap: 24px;
  margin-top: 28px;
`

export const Lock = styled.Image`
  width: 18px;
  height: 19px;
`

export const Form = styled.View`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 20px;
`

export const Title = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingThree}
  text-align: center;
  margin-top: 24px;
  margin-bottom: 24px;
`

export const MainContent = styled.View`
  width: 100%;
  align-items: center;
`

export const Container = styled.ScrollView`
  padding: 0px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
