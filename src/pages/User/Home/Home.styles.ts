import { HeadingFive, ParagraphL } from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const HideOnTrue = styled.View<{ hide?: boolean }>`
  display: ${({ hide }) => (hide ? 'none' : 'flex')};
`

export const TagsContainer = styled.View`
  display: flex;
  flex-direction: row;
  gap: 12px;
`

export const MostPopularTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`

export const MostPopularHeader = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 24px 24px 0px 24px;
`

export const MostPopularContainer = styled.View`
  display: flex;
  gap: 20px;
  padding-bottom: 24px;
`

export const GreenButton = styled.Text`
  color: ${({ theme }) => theme.primary[500]};
  ${ParagraphL}
  font-weight: 700;
`

export const SpecialOffersTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`

export const SpecialOffersHeader = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0px 24px;
`

export const SpecialOffersContainer = styled.View`
  display: flex;
  gap: 20px;
  padding-top: 12px;
`

export const SearchContainer = styled.View`
  padding: 16px 24px 12px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const WelcomeText = styled.Text`
  color: ${({ theme }) => theme.greyscale[300]};
  ${ParagraphL}
  font-weight: 400;
`

export const Username = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingFive};
  font-weight: 700;
`

export const ProfilePicture = styled.Image`
  height: 48px;
  width: 48px;
  border-radius: 24px;
`

export const UserInfo = styled.View`
  display: flex;
  gap: 2px;
  margin-right: auto;
`

export const HeaderActionsRow = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 18px;
`

export const HomeHeader = styled.View`
  min-height: 64px;
  display: flex;
  gap: 14px;
  flex-direction: row;
  align-items: center;
  padding: 12px 24px 8px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Container = styled.View`
  display: flex;
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
