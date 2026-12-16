import {
  ParagraphL,
  ParagraphM,
  ParagraphXL,
} from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const MethodInfoText = styled.Text`
  ${ParagraphL}
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
`

export const MethodText = styled.Text`
  ${ParagraphM}
  font-weight: 500;
  color: ${({ theme }) => theme.greyscale[500]};
`

export const MethodInfo = styled.View`
  display: flex;
  flex: 1;
  gap: 8px;
`

export const MethodIcon = styled.View`
  height: 80px;
  width: 80px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const IconShadow = styled.View`
  background: rgba(1, 183, 99, 0.08);
  border-radius: 40px;
  height: 80px;
  width: 80px;
  position: absolute;
`

export const MethodButton = styled.TouchableOpacity<{ selected: boolean }>`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  width: 100%;
  padding: 20px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  border: ${({ theme, selected }) =>
    selected
      ? `1.5px solid ${theme.primary[500]}`
      : `1px solid ${theme.darkColors.dark3}`};
`

export const InfoText = styled.Text`
  ${ParagraphXL}
  line-height: 25px;
  font-weight: 500;
  color: ${({ theme }) => theme.other.white};
`

export const Methods = styled.View`
  display: flex;
  gap: 20px;
  width: 100%;
`

export const FooterButtonWrap = styled.View`
  padding: 12px 24px 24px 24px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const Container = styled.ScrollView`
  flex: 1;
  padding: 0px 24px;
`

export const ScreenWrap = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
