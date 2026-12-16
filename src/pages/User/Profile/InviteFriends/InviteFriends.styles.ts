import { HeadingSix, ParagraphM, ParagraphS } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const ContactRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 16px;
`

export const AvatarCircle = styled.View<{ bgColor: string }>`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background-color: ${({ bgColor }) => bgColor};
  align-items: center;
  justify-content: center;
`

export const AvatarInitials = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const ContactInfo = styled.View`
  flex: 1;
  gap: 4px;
`

export const ContactName = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const ContactPhone = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[500]};
`

export const InviteButton = styled.TouchableOpacity<{ invited: boolean }>`
  padding: 7px 18px;
  border-radius: 100px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.primary[500]};
  background-color: ${({ theme, invited }) =>
    invited ? 'transparent' : theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const InviteButtonText = styled.Text<{ invited: boolean }>`
  ${ParagraphS}
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme, invited }) =>
    invited ? theme.primary[500] : theme.other.white};
`
