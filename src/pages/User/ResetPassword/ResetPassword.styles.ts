import {
  HeadingFour,
  ParagraphL,
  ParagraphXL,
} from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const ModalInfo = styled.View`
  display: flex;
  gap: 16px;
  align-items: center;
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

export const ModalDescription = styled.Text`
  ${ParagraphL}
  line-height: 22px;
  text-align: center;
  color: ${({ theme }) => theme.greyscale[200]};
`

export const ModalTitle = styled.Text`
  ${HeadingFour}
  text-align: center;
  color: ${({ theme }) => theme.other.white};
`

export const Info = styled.Text`
  ${ParagraphXL}
  font-weight: 500;
  color: ${({ theme }) => theme.other.white};
  text-align: left;
  align-self: flex-start;
  width: 100%;
  margin-bottom: 4px;
`

export const CheckboxWrap = styled.View`
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 4px;
`

export const Wrapper = styled.View`
  width: 100%;
  display: flex;
  gap: 20px;
`

export const FooterButtonWrap = styled.View`
  padding: 12px 24px 24px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Container = styled.ScrollView`
  flex: 1;
`

export const ScreenWrap = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
