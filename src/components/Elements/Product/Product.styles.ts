import {
  HeadingFour,
  HeadingSix,
  ParagraphL,
  ParagraphM,
  ParagraphXS,
} from 'src/styles/utils/typography'

import { Heart } from 'src/assets/svg/Heart'
import styled from 'styled-components/native'

export const Price = styled.Text<{ size: string }>`
  ${({ size }) => (size === 'large' ? HeadingFour : HeadingSix)}
  color: ${({ theme }) => theme.primary[500]};
`

export const AmountSoldText = styled.Text<{ size: string }>`
  ${ParagraphXS}
  background-color: rgba(1, 183, 99, 0.08);
  color: ${({ theme }) => theme.primary[500]};
  border: 1px solid ${({ theme }) => theme.primary[500]};
  padding: 3px 10px;
  border-radius: 6px;
`

export const RatingText = styled.Text<{ size: string }>`
  ${({ size }) => (size === 'large' ? ParagraphL : ParagraphM)}

  color: ${({ theme }) => theme.other.white}
`

export const Rating = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
`

export const InfoContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const Title = styled.Text<{ size: string }>`
  ${({ size }) => (size === 'large' ? HeadingFour : HeadingSix)}
  color: ${({ theme }) => theme.other.white};
`

export const StyledHeart = styled(Heart)<{ size?: string }>``

export const HeartButton = styled.TouchableOpacity`
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 4px;
`

export const ProductImage = styled.Image<{ size?: string }>`
  height: 100%;
  width: 100%;
  background-color: #262a34;
  border-radius: 20px;
`

export const ImageContainer = styled.View<{ size?: string }>`
  ${({ size }) =>
    size === 'large'
      ? 'width: 240px; height: 240px;'
      : 'width: 100%; aspect-ratio: 1;'}
  background-color: #262a34;
  border-radius: 24px;
  overflow: hidden;
  padding: 8px;
`

export const Container = styled.TouchableOpacity<{ size?: string }>`
  width: ${({ size }) => (size === 'large' ? '240px' : '100%')};
  flex: ${({ size }) => (size === 'large' ? 'none' : '1')};
  min-width: ${({ size }) => (size === 'large' ? '240px' : '0px')};
  max-width: ${({ size }) => (size === 'large' ? '240px' : '48%')};
  display: flex;
  gap: 10px;
`
