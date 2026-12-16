import { ParagraphL } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const PaymentStatus = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const FooterContainer = styled.View`
  padding: 16px 24px 0px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
