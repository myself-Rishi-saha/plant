import {
  HeadingFive,
  HeadingSix,
  ParagraphM,
  ParagraphS,
  ParagraphXS,
} from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const CardPreview = styled.ImageBackground`
  border-radius: 28px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.primary[500]};
  height: 210px;
  padding: 26px;
  justify-content: space-between;
`

export const CardTopRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

export const CardBrandTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`

export const CardNetworkRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`

export const CardNumberPreview = styled.Text`
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: ${({ theme }) => theme.other.white};
`

export const CardBottomRow = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
`

export const CardMetaCol = styled.View`
  gap: 4px;
`

export const CardMetaLabel = styled.Text`
  ${ParagraphXS}
  color: rgba(255, 255, 255, 0.8);
`

export const CardMetaValue = styled.Text`
  ${ParagraphM}
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
`

export const MastercardMark = styled.View`
  flex-direction: row;
  align-items: center;
`

export const MastercardCircleLeft = styled.View`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background-color: #eb001b;
`

export const MastercardCircleRight = styled.View`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background-color: #f79e1b;
  margin-left: -10px;
  opacity: 0.92;
`

export const FieldGroup = styled.View`
  gap: 10px;
`

export const FieldRow = styled.View`
  flex-direction: row;
  gap: 16px;
`

export const FieldCol = styled.View`
  flex: 1;
  gap: 10px;
`

export const FieldLabel = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const InputBox = styled.View<{ focused?: boolean; hasError?: boolean }>`
  background-color: ${({ theme, focused }) =>
    focused ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  border-radius: 16px;
  height: 56px;
  padding-horizontal: 18px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-width: 1.5px;
  border-color: ${({ theme, focused, hasError }) =>
    hasError
      ? theme.status.error
      : focused
      ? theme.primary[500]
      : theme.darkColors.dark2};
`

export const StyledTextInput = styled.TextInput`
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const ErrorText = styled.Text`
  ${ParagraphS}
  color: ${({ theme }) => theme.status.error};
`

export const FooterContainer = styled.View`
  padding: 16px 24px 0px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
