import { HeadingFive, ParagraphM } from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Desc = styled.Text`
  ${ParagraphM}
  font-size: 14px;
  line-height: 22px;
  color: ${({ theme }) => theme.greyscale[300]};
`

export const Title = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`
