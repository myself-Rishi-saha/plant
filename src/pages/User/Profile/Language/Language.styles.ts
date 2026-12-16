import { HeadingFive, ParagraphL } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const SectionTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
`

export const Divider = styled.View`
  width: 100%;
  height: 1px;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const LanguageRow = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: 4px;
`

export const LanguageLabel = styled.Text`
  ${ParagraphL}
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const RadioOuter = styled.View`
  width: 22px;
  height: 22px;
  border-radius: 11px;
  border-width: 2.5px;
  border-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const RadioInner = styled.View`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${({ theme }) => theme.primary[500]};
`
