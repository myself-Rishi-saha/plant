import { ParagraphM, ParagraphS, ParagraphXS } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const TodayBadgeWrap = styled.View`
  align-items: center;
  margin-bottom: 8px;
`

export const TodayBadge = styled.View`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  padding: 6px 14px;
  border-radius: 8px;
`

export const TodayText = styled.Text`
  ${ParagraphXS}
  font-weight: 600;
  color: ${({ theme }) => theme.greyscale[400]};
`

export const BubbleRow = styled.View<{ isUser: boolean }>`
  width: 100%;
  align-items: ${({ isUser }) => (isUser ? 'flex-end' : 'flex-start')};
`

export const Bubble = styled.View<{ isUser: boolean }>`
  max-width: 80%;
  background-color: ${({ theme, isUser }) =>
    isUser ? theme.primary[500] : theme.darkColors.dark3};
  border-radius: 16px;
  border-top-left-radius: ${({ isUser }) => (isUser ? '16px' : '6px')};
  border-bottom-right-radius: ${({ isUser }) => (isUser ? '6px' : '16px')};
  padding: 12px 16px;
  gap: 4px;
`

export const BubbleFooter = styled.View`
  flex-direction: row;
  justify-content: flex-end;
  align-items: flex-end;
  gap: 8px;
`

export const MessageText = styled.Text`
  ${ParagraphM}
  line-height: 20px;
  color: ${({ theme }) => theme.other.white};
`

export const TimeText = styled.Text<{ isUser: boolean }>`
  ${ParagraphXS}
  color: ${({ theme, isUser }) =>
    isUser ? 'rgba(255, 255, 255, 0.85)' : theme.greyscale[400]};
`

export const ComposerContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding-horizontal: 24px;
  padding-top: 12px;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const InputWrapper = styled.View<{ focused: boolean }>`
  flex: 1;
  min-height: 54px;
  max-height: 110px;
  background-color: ${({ theme, focused }) =>
    focused ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  border-radius: 16px;
  padding-horizontal: 16px;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  border-width: 1.5px;
  border-color: ${({ theme, focused }) =>
    focused ? theme.primary[500] : theme.darkColors.dark2};
`

export const MessageInput = styled.TextInput`
  flex: 1;
  font-size: 14px;
  color: ${({ theme }) => theme.other.white};
  padding-vertical: 12px;
`

export const SendButton = styled.TouchableOpacity`
  width: 54px;
  height: 54px;
  border-radius: 27px;
  background-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`
