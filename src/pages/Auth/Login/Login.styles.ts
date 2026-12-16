import { HeadingThree, ParagraphL } from 'src/styles/utils/typography'
import { OtherMethods } from '../CreateAccount/CreateAccount.styles'
import styled from 'styled-components/native'

export const StyledOtherMethods = styled(OtherMethods)`
  gap: 24px;
  margin-top: 24px;
  display: flex;
  align-items: center;
`

export const GreenText = styled.Text`
  ${ParagraphL}
  font-weight: 600;
  color: ${({ theme }) => theme.primary[500]};
`

export const Lock = styled.Image`
  width: 18px;
  height: 19px;
`

export const Form = styled.View`
  width: 100%;
  display: flex;
  gap: 20px;
  align-items: center;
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
