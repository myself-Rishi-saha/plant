import { HeadingSix, ParagraphM } from 'src/styles/utils/typography'
import styled from 'styled-components/native'

export const SafeContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const TabsRow = styled.View`
  flex-direction: row;
  margin-horizontal: 24px;
  margin-top: 8px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.darkColors.dark3};
`

export const TabButton = styled.TouchableOpacity<{ active: boolean }>`
  flex: 1;
  align-items: center;
  padding-vertical: 14px;
  border-bottom-width: ${({ active }) => (active ? '3px' : '0px')};
  border-bottom-color: ${({ theme }) => theme.primary[500]};
`

export const TabText = styled.Text<{ active: boolean }>`
  ${HeadingSix}
  color: ${({ theme, active }) =>
    active ? theme.primary[500] : theme.greyscale[600]};
`

export const CategoryChip = styled.TouchableOpacity<{ selected: boolean }>`
  padding: 8px 20px;
  border-radius: 100px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.primary[500]};
  background-color: ${({ theme, selected }) =>
    selected ? theme.primary[500] : 'transparent'};
`

export const CategoryChipText = styled.Text<{ selected: boolean }>`
  ${ParagraphM}
  font-weight: 700;
  color: ${({ theme, selected }) =>
    selected ? theme.other.white : theme.primary[500]};
`

export const SearchBox = styled.View<{ focused: boolean }>`
  margin-horizontal: 24px;
  background-color: ${({ theme, focused }) =>
    focused ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  border-radius: 16px;
  height: 56px;
  padding-horizontal: 18px;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  border-width: 1.5px;
  border-color: ${({ theme, focused }) =>
    focused ? theme.primary[500] : theme.darkColors.dark2};
`

export const SearchField = styled.TextInput`
  flex: 1;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.other.white};
`

export const AccordionCard = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  padding: 20px;
  gap: 14px;
`

export const AccordionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

export const AccordionQuestion = styled.Text`
  ${HeadingSix}
  font-size: 16px;
  color: ${({ theme }) => theme.other.white};
  flex: 1;
`

export const AccordionDivider = styled.View`
  width: 100%;
  height: 1px;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

export const AccordionAnswer = styled.Text`
  ${ParagraphM}
  line-height: 21px;
  color: ${({ theme }) => theme.greyscale[300]};
`

export const EmptyState = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[500]};
  text-align: center;
  margin-top: 24px;
`

export const ContactCard = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 20px;
  padding: 22px 20px;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`

export const ContactLabel = styled.Text`
  ${HeadingSix}
  font-size: 17px;
  color: ${({ theme }) => theme.other.white};
`
