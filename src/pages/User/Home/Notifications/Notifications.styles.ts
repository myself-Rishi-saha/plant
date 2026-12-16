import { HeadingFive, HeadingSix, ParagraphM } from 'src/styles/utils/typography'
import { Loading } from 'src/assets/animations/Loading'
import styled from 'styled-components/native'

export const StyledLoading = styled(Loading)`
  width: 200px;
  height: 200px;
`

export const LoadingContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`

export const NotificationIcon = styled.View`
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.primary[500]};
  border-radius: 27px;
  flex-shrink: 0;
`

export const NotificationDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[400]};
  line-height: 20px;
  flex-shrink: 1;
`

export const NotificationTitle = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
  flex-shrink: 1;
`

export const NotificationDetails = styled.View`
  display: flex;
  flex: 1;
  gap: 6px;
`

export const Notification = styled.View`
  padding: 16px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`

export const Notifications = styled.View`
  display: flex;
  flex-direction: column;
  gap: 18px;
`

export const DateTitle = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const Container = styled.View`
  display: flex;
  gap: 18px;
`

export const EmptyContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  gap: 8px;
`

export const EmptyTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
  text-align: center;
`

export const EmptyDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[400]};
  text-align: center;
`
