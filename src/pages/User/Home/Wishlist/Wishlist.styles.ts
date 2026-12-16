import { HeadingFive, ParagraphM } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const SearchWrapper = styled.View`
  padding: 8px 24px 4px 24px;
`

export const ChipsWrapper = styled.View`
  padding: 12px 0px 16px 0px;
`

export const EmptyContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  gap: 8px;
`

export const EmptyTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
  text-align: center;
`

export const EmptyDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[400]};
  text-align: center;
`
