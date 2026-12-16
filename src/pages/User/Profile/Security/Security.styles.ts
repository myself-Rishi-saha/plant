import { HeadingFive, ParagraphL } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const SwitchContainer = styled.View`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: 2px;
`

export const SwitchLabel = styled.Text`
  ${ParagraphL}
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.other.white};
`

export const NavRow = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: 4px;
`

export const ButtonsGroup = styled.View`
  gap: 16px;
  margin-top: 8px;
`
