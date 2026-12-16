import {
  HeadingFive,
  HeadingOne,
  ParagraphM,
} from 'src/styles/utils/typography'

import { Button } from '../Button'
import styled from 'styled-components/native'

export const TopUpLabel = styled.Text`
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
  font-size: 14px;
`

export const TopUpButton = styled(Button)`
  min-width: 118px;
  min-height: 38px;
  height: 38px;
  margin-bottom: 8px;
  background-color: ${({ theme }) => theme.other.white};
`

export const BalanceNumber = styled.Text`
  ${HeadingOne}
  font-size: 38px;
  color: ${({ theme }) => theme.other.white};
`

export const BalanceTitle = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
`

export const BalanceContainer = styled.View`
  display: flex;
  flex: 1;
  padding-right: 12px;
`

export const Bottom = styled.View`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
`

export const MastercardCircleLeft = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background-color: #eb001b;
`

export const MastercardCircleRight = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background-color: #f79e1b;
  margin-left: -8px;
  opacity: 0.92;
`

export const MastercardMark = styled.View`
  flex-direction: row;
  align-items: center;
`

export const CardLogos = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const CardNumber = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${ParagraphM}
`

export const CardName = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingFive}
`

export const TopCardDetails = styled.View`
  display: flex;
  gap: 8px;
`

export const Top = styled.View`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

export const Container = styled.ImageBackground`
  border-radius: 40px;
  overflow: hidden;
  display: flex;
  justify-content: space-between;
  gap: 24px;
  background-color: ${({ theme }) => theme.primary[500]};
  height: 221px;
  padding: 32px;
`
