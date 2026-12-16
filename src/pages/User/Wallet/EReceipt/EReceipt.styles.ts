import {
  HeadingSix,
  ParagraphL,
  ParagraphM,
  ParagraphS,
  ParagraphXS,
} from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const Root = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const ScrollContent = styled.ScrollView`
  flex: 1;
`

export const BarcodeContainer = styled.View`
  align-items: center;
  justify-content: center;
  padding: 8px 0px 4px 0px;
  gap: 8px;
`

export const BarcodeDigits = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
  letter-spacing: 2px;
  font-weight: 500;
`

export const Card = styled.View`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  padding: 20px;
  gap: 16px;
`

export const ItemCard = styled.View`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  padding: 18px 20px;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`

export const ItemImage = styled.Image`
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const ItemIconBadge = styled.View`
  width: 54px;
  height: 54px;
  border-radius: 27px;
  background-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const ItemInfo = styled.View`
  flex: 1;
  gap: 4px;
`

export const ItemTitle = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const ItemSubtitle = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.greyscale[500]};
`

export const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`

export const RowLabel = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[400]};
`

export const RowValue = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.other.white};
  font-weight: 600;
`

export const PromoValue = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 600;
`

export const Divider = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const CopyRow = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`

export const CopiedPill = styled.View`
  background-color: rgba(1, 183, 99, 0.16);
  border-radius: 6px;
  padding: 2px 8px;
`

export const CopiedText = styled.Text`
  ${ParagraphXS}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const StatusBadge = styled.View`
  background-color: rgba(1, 183, 99, 0.12);
  border-radius: 6px;
  padding: 4px 10px;
`

export const StatusText = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const CategoryValueRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`

export const PopoverBackdrop = styled.TouchableWithoutFeedback``

export const PopoverOverlay = styled.View`
  position: absolute;
  top: 0px;
  left: 0px;
  right: 0px;
  bottom: 0px;
  z-index: 50;
`

export const PopoverMenu = styled.View`
  position: absolute;
  top: 4px;
  right: 20px;
  width: 214px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.darkColors.dark3};
  padding: 4px 16px;
  z-index: 51;
`

export const PopoverItem = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 14px 0px;
`

export const PopoverItemText = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
  font-weight: 600;
`
