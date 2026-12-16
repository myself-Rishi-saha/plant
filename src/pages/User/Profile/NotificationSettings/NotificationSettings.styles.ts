import { ParagraphL } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: 4px;
`

export const Label = styled.Text`
  ${ParagraphL}
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
  flex: 1;
  padding-right: 16px;
`
