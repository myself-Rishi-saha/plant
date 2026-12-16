import {
  HeadingFive,
  HeadingSix,
  ParagraphL,
  ParagraphM,
  ParagraphS,
} from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const PromoDiscountValue = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 600;
`

export const PromoRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
`

export const PromoInputWrap = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 16px;
  height: 56px;
  padding: 0px 20px;
  justify-content: center;
`

export const PromoInput = styled.TextInput`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
`

export const PromoAppliedBadge = styled.View`
  background-color: ${({ theme }) => theme.primary[500]};
  border-radius: 100px;
  padding: 12px 18px;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const PromoAppliedText = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
  font-weight: 700;
`

export const PromoAddButton = styled.TouchableOpacity`
  width: 48px;
  height: 48px;
  border-radius: 24px;
  background-color: rgba(1, 183, 99, 0.16);
  align-items: center;
  justify-content: center;
`

export const PromoAddInner = styled.View`
  width: 38px;
  height: 38px;
  border-radius: 19px;
  background-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const ShippingSelectedIcon = styled.View`
  width: 44px;
  height: 44px;
  border-radius: 22px;
  background-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const ShippingSelectedInfo = styled.View`
  flex: 1;
  gap: 4px;
`

export const ShippingSelectedEta = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.greyscale[400]};
`

export const ShippingSelectedPrice = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.primary[500]};
`

export const TotalAmountValue = styled.Text`
  ${ParagraphL}
  color: ${({ theme }) => theme.other.white};
  font-weight: 600;
`

export const TotalAmountTitle = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[300]};
`

export const TotalAmountRow = styled.View`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const TotalAmountContainer = styled.View`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  padding: 24px;
  border-radius: 16px;
  display: flex;
  gap: 22px;
`

export const ChooseShippingText = styled.Text`
  margin-right: auto;
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const ChooseShippingButton = styled.TouchableOpacity`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
`

export const CheckoutBoldArrow = styled.View`
  padding-left: 16px;
`

export const BottomSheetContainer = styled.View`
  padding: 24px;
`

export const Line = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const ShippingInfoAddress = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white}
`

export const ShippingInfoTitle = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white}
`

export const ShippingInfo = styled.View`
  display: flex;
  gap: 6px;
  margin-right: auto;
`

export const ShippingInfoIcon = styled.View`
  background-color: ${({ theme }) => theme.primary[500]};
  padding: 8px;
  border-radius: 50px;
`

export const ShippingInfoCard = styled.View`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  min-width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  align-items: center;
  padding: 20px;
  border-radius: 24px;
  gap: 16px;
`

export const CheckoutTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`

export const Container = styled.View`
  display: flex;
  align-items: flex-start;
  gap: 24px;
  flex-direction: column;
  flex: 1;
`
