import { Input } from 'src/components/Form/Elements/Inputs'
import { ParagraphL, ParagraphM } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const AmountChip = styled.TouchableOpacity<{ selected?: boolean }>`
  flex: 1;
  min-width: 96px;
  height: 38px;
  border-radius: 100px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.primary[500]};
  background-color: ${({ selected }) =>
    selected ? 'rgba(1, 183, 99, 0.22)' : 'rgba(1, 183, 99, 0.08)'};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0px 10px;
`

export const AmountChipText = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.primary[500]};
  font-weight: 700;
`

export const AmountsContainer = styled.View`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 12px;
  max-width: 400px;
  width: 100%;
  align-self: center;
`

export const AmountInput = styled(Input)`
  background-color: transparent;
  border-width: 2px;
  border-color: ${({ theme }) => theme.primary[500]};
  padding: 28px 20px;
  border-radius: 24px;
`

export const Title = styled.Text`
  text-align: center;
  color: ${({ theme }) => theme.greyscale[300]};
  ${ParagraphL}
`

export const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
