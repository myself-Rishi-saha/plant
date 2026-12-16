import { ParagraphL, ParagraphM, ParagraphS } from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const LikeCount = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.other.white};
  font-weight: 600;
`

export const LikeButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`

export const FooterRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 20px;
`

export const RatingActions = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  margin-left: auto;
`

export const CreatedDate = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.greyscale[500]};
`

export const Description = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${ParagraphM}
  letter-spacing: 0.2px;
  line-height: 25px;
`

export const RatingValue = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.primary[500]}
`

export const ReviewRating = styled.View`
  display: flex;
  flex-direction: row;
  border-width: 2px;
  border-color: ${({ theme }) => theme.primary[500]};
  padding: 6px 15px;
  border-radius: 100px;
  align-items: center;
  gap: 9px;
  margin-left: auto;
`

export const Username = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.other.white}
`

export const Avatar = styled.Image`
  width: 48px;
  height: 48px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 24px;
`

export const InfoContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`

export const Container = styled.View`
  padding: 0px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`
