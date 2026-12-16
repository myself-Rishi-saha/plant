import {
  HeadingFive,
  HeadingFour,
  ParagraphM,
} from 'src/styles/utils/typography'

import { BottomSheetTextInput } from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import styled from 'styled-components/native'

export const Container = styled.View`
  flex: 1;
  padding: 8px 24px 24px 24px;
  gap: 18px;
`

export const Title = styled.Text`
  ${HeadingFour}
  text-align: center;
  color: ${({ theme }) => theme.other.white};
`

export const Divider = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const PromptWrap = styled.View`
  align-items: center;
  gap: 6px;
`

export const PromptTitle = styled.Text`
  ${HeadingFive}
  color: ${({ theme }) => theme.other.white};
  text-align: center;
`

export const PromptDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[500]};
  text-align: center;
`

export const StarsRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 16px;
`

export const ReviewInputBox = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-width: 1px;
  border-color: ${({ theme }) => theme.primary[500]};
  border-radius: 16px;
  padding: 12px 16px;
  min-height: 56px;
  gap: 10px;
`

export const ReviewTextInput = styled(BottomSheetTextInput)`
  flex: 1;
  color: ${({ theme }) => theme.other.white};
  ${ParagraphM}
`

export const Actions = styled.View`
  flex-direction: row;
  gap: 12px;
`

export const ActionButton = styled(Button)`
  min-width: undefined;
  flex: 1;
`
