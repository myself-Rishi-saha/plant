import {
  HeadingFour,
  ParagraphL,
  ParagraphM,
  ParagraphXL,
} from 'src/styles/utils/typography'

import { Ionicons } from '@expo/vector-icons'
import styled from 'styled-components/native'

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const ChevArrow = styled(Ionicons)``

export const RightAccessory = styled.View`
  margin-left: auto;
  flex-direction: row;
  align-items: center;
  gap: 12px;
`

export const OptionValue = styled.Text`
  ${ParagraphXL}
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const ProfileOptionLabel = styled.Text<{ color?: string }>`
  ${ParagraphXL}
  font-weight: 600;
  color: ${({ theme, color }) => (color ? color : theme.other.white)};
`

export const ProfileOptionIcon = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
`

export const ProfileOption = styled.TouchableOpacity`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
  padding-vertical: 2px;
`

export const OptionsList = styled.View`
  gap: 20px;
`

export const Line = styled.View`
  width: 100%;
  height: 1px;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const Email = styled.Text`
  ${ParagraphM}
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const FullName = styled.Text`
  ${HeadingFour}
  color: ${({ theme }) => theme.other.white};
  margin-top: 6px;
`

export const ProfilePreview = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`

export const ToastContainer = styled.View`
  position: absolute;
  bottom: 16px;
  left: 24px;
  right: 24px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-width: 1px;
  border-color: ${({ theme }) => theme.primary[500]};
  border-radius: 16px;
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const ToastText = styled.Text`
  ${ParagraphL}
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
  flex: 1;
`
