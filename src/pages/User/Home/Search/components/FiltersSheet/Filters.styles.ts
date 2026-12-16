import {
  HeadingFour,
  HeadingSix,
  ParagraphM,
} from 'src/styles/utils/typography'

import { Slider } from '@miblanchard/react-native-slider'
import styled from 'styled-components/native'

export const ButtonSlot = styled.View`
  flex: 1;
`

export const SubmitContainer = styled.View`
  margin: 0px 24px;
  border-style: solid;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.darkColors.dark3};
  display: flex;
  flex-direction: row;
  padding-top: 20px;
  gap: 12px;
`

export const RatingText = styled.Text<{ selected?: boolean }>`
  color: ${({ theme, selected }) =>
    selected ? theme.other.white : theme.primary[500]};
  font-weight: 600;
`

export const RatingChipContent = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`

export const PriceRangeDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.other.white};
  font-weight: 600;
  margin-top: -16px;
  text-align: center;
`

export const PriceRangeContainer = styled.View`
  margin-bottom: 4px;
`

export const HistogramContainer = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  height: 60px;
  margin: 0px 24px -6px 24px;
  padding: 0px 8px;
`

export const HistogramBar = styled.View<{ barHeight: number; active: boolean }>`
  width: 4px;
  height: ${({ barHeight }) => barHeight}px;
  border-radius: 2px;
  background-color: ${({ theme, active }) =>
    active ? theme.primary[500] : theme.darkColors.dark3};
`

export const StyledSlider = styled(Slider)``

export const FilterTitle = styled.Text`
  color: ${({ theme }) => theme.other.white};
  ${HeadingSix}
  margin: 0px 24px;
`

export const FiltersTitle = styled.Text`
  padding: 6px 0px 20px 0px;
  color: ${({ theme }) => theme.other.white};
  ${HeadingFour}
  border-style: solid;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.darkColors.dark3};
  text-align: center;
  margin: 0px 24px;
`

export const FilterContainer = styled.View`
  display: flex;
  flex-direction: column;
  gap: 20px;
`
