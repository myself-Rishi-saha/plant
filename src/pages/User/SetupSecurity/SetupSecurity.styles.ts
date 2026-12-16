import {
  HeadingFour,
  ParagraphL,
  ParagraphXL,
} from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const ScreenContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const PinBody = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 24px;
  gap: 48px;
`

export const Subtitle = styled.Text`
  ${ParagraphXL}
  line-height: 26px;
  font-weight: 400;
  color: ${({ theme }) => theme.greyscale[200]};
  text-align: center;
`

export const PinRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
`

export const PinBox = styled.View<{ isActive: boolean }>`
  flex: 1;
  max-width: 78px;
  height: 61px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, isActive }) =>
    isActive ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  border: ${({ theme, isActive }) =>
    isActive
      ? `1.5px solid ${theme.primary[500]}`
      : `1px solid ${theme.darkColors.dark3}`};
`

export const PinDot = styled.View`
  width: 18px;
  height: 18px;
  border-radius: 9px;
  background-color: ${({ theme }) => theme.other.white};
`

export const PinDigit = styled.Text`
  ${HeadingFour}
  color: ${({ theme }) => theme.other.white};
  font-weight: 700;
`

export const PinContinueWrap = styled.View`
  padding: 0px 24px 24px 24px;
`

export const FingerprintBody = styled.View`
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding: 36px 24px 32px 24px;
`

export const FingerprintIconWrap = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  padding: 16px;
`

export const DualButtonRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 0px 24px 24px 24px;
`

export const HalfButtonSlot = styled.View`
  flex: 1;
`

export const SuccessModal = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 340px;
  max-width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 40px;
  gap: 24px;
  padding: 40px 32px 24px 32px;
`

export const ModalInfo = styled.View`
  display: flex;
  gap: 16px;
  align-items: center;
`

export const ModalTitle = styled.Text`
  ${HeadingFour}
  text-align: center;
  color: ${({ theme }) => theme.other.white};
`

export const ModalDescription = styled.Text`
  ${ParagraphL}
  line-height: 22px;
  text-align: center;
  color: ${({ theme }) => theme.greyscale[200]};
`
