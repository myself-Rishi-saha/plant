import { EditPen as EditPenSVG } from 'src/assets/svg/EditPen'
import { HeadingFour, ParagraphL } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const EditPen = styled(EditPenSVG)`
  position: absolute;
  bottom: 0px;
  right: 0px;
`

export const EmptyAvatarCircle = styled.View`
  width: 140px;
  height: 140px;
  border-radius: 70px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  align-items: center;
  justify-content: center;
`

export const ProfilePictureContainer = styled.View`
  position: relative;
  width: 140px;
  height: 140px;
  align-items: center;
  justify-content: center;
`

export const PhonePrefix = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  flex-shrink: 0;
  gap: 6px;
  padding-right: 4px;
`

export const DialCodeText = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const FlagEmoji = styled.Text`
  font-size: 20px;
`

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

export const FooterButtonWrap = styled.View`
  padding: 12px 24px 24px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Container = styled.ScrollView`
  flex: 1;
  display: flex;
`

export const ScreenWrap = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
