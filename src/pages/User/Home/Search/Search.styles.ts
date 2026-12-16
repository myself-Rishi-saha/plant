import {
  HeadingFive,
  HeadingFour,
  ParagraphL,
  ParagraphM,
  ParagraphXL,
} from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const NothingFoundDesc = styled.Text`
  ${ParagraphXL}
  color: ${({ theme }) => theme.greyscale[300]};
  text-align: center;
  line-height: 26px;
`

export const NothingFoundTitle = styled.Text`
  ${HeadingFour}
  color: ${({ theme }) => theme.other.white};
`

export const NothingFoundInfo = styled.View`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const NothingFoundContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 72px;
  gap: 32px;
  padding: 0px 12px;
`

export const GreenText = styled.Text`
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const FoundCountText = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const ClearAllText = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const SearchText = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingFive}
  flex: 1;
  margin-right: 12px;
`

export const ResultsHeader = styled.View`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const ResultsContainer = styled.View`
  display: flex;
  gap: 20px;
  flex: 1;
`

export const LoadingContainer = styled.View`
  display: flex;
  width: 100%;
  margin-top: 96px;
  align-items: center;
  justify-content: center;
`

export const RecentSearchText = styled.Text`
  color: ${({ theme }) => theme.greyscale[400]};
  ${ParagraphXL}
  flex: 1;
  margin-right: 12px;
`

export const RecentSearch = styled.View`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`

export const Line = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const RecentTitle = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingFive}
`

export const RecentHeader = styled.View`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const RecentContainer = styled.View`
  display: flex;
  gap: 20px;
  flex: 1;
`

export const Container = styled.View`
  padding: 12px 24px 0px 24px;
  display: flex;
  gap: 20px;
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
