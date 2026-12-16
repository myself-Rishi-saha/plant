import {
  HeadingFive,
  HeadingSix,
  ParagraphS,
} from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const ShippingTypePrice = styled.Text`
  flex-shrink: 0;
  ${HeadingFive}
  font-weight: 700;
  color: ${({ theme }) => theme.primary[500]};
  padding: 0px;
`

export const ShippingTypeDesc = styled.Text`
  ${ParagraphS}
  font-size: 12px;
  line-height: 16px;
  color: ${({ theme }) => theme.greyscale[300]};
`

export const ShippingTypeTitle = styled.Text`
  ${HeadingSix}
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
`

export const ShippingTypeInfo = styled.View`
  flex: 1;
  min-width: 0px;
  gap: 6px;
`

export const ShippingTypeIcon = styled.View`
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.primary[500]};
  border-radius: 26px;
`

export const ShippingTypeContainer = styled.TouchableOpacity`
  display: flex;
  flex-direction: row;
  gap: 16px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 24px;
  padding: 20px;
  align-items: center;
`

export const Container = styled.ScrollView`
  display: flex;
  flex-direction: row;
  gap: 16px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 24px;
  padding: 20px;
  align-items: center;
`
