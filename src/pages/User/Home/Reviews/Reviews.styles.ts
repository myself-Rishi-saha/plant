import { HeadingFive, ParagraphM } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const NothingFoundText = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingFive}
  text-align: center;
`

export const NothingFoundSubText = styled.Text`
  color: ${({ theme }) => theme.greyscale[400]};
  ${ParagraphM}
  text-align: center;
`

export const NothingFoundContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 24px;
  gap: 8px;
`

export const RatingText = styled.Text<{ selected?: boolean }>`
  color: ${({ theme, selected }) =>
    selected ? theme.other.white : theme.primary[500]};
  font-weight: 600;
`

export const SearchWrapper = styled.View`
  padding: 8px 24px 4px 24px;
`

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
