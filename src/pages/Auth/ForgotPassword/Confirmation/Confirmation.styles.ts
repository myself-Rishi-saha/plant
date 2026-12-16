import { HeadingFour, ParagraphXL } from 'src/styles/utils/typography'

import { CodeField } from 'react-native-confirmation-code-field'
import styled from 'styled-components/native'

export const TextCell = styled.Text<{ isFocused: boolean }>`
  text-align: center;
  color: ${({ theme }) => theme.other.white};
  ${HeadingFour}
  margin-bottom: ${({ isFocused }) => (isFocused ? '4px' : '0px')};
`

export const TextCellContainer = styled.View<{ isFocused?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 60px;
  margin: 0px 3px;
  background-color: ${({ theme, isFocused }) =>
    isFocused ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  border-radius: 16px;
  border: ${({ theme, isFocused }) =>
    isFocused
      ? `1.5px solid ${theme.primary[500]}`
      : `1px solid ${theme.darkColors.dark3}`};
`

export const StyledCodeField = styled(CodeField)`
  display: flex;
  justify-content: center;
`

export const ConfirmationText = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${ParagraphXL}
  font-weight: 500;
  text-align: center;
`

export const GreenConfirmationText = styled.Text`
  ${ParagraphXL}
  font-weight: 600;
  color: ${({ theme }) => theme.primary[500]};
`

export const ResendButton = styled.TouchableOpacity`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`

export const ScreenRoot = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Wrapper = styled.View`
  display: flex;
  gap: 36px;
  justify-content: center;
  align-items: center;
  flex: 1;
  padding: 0px 24px;
`

export const VerifyButtonWrap = styled.View`
  padding: 0px 24px 20px 24px;
`

export const Container = styled.View`
  display: flex;
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
