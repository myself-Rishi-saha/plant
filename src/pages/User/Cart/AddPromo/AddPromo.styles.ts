import { HeadingSix, ParagraphM } from 'src/styles/utils/typography'

import styled from 'styled-components/native'

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`

export const SearchWrap = styled.View`
  padding: 12px 24px 0px 24px;
`

export const SearchBox = styled.View<{ focused?: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-radius: 16px;
  padding: 0px 16px;
  height: 52px;
  border-width: 1px;
  border-color: ${({ theme, focused }) =>
    focused ? theme.primary[500] : theme.darkColors.dark3};
`

export const SearchInput = styled.TextInput`
  flex: 1;
  color: ${({ theme }) => theme.other.white};
  ${ParagraphM}
`

export const PromoIconOuter = styled.View`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background-color: rgba(1, 183, 99, 0.16);
  align-items: center;
  justify-content: center;
`

export const PromoIconInner = styled.View`
  width: 42px;
  height: 42px;
  border-radius: 21px;
  background-color: ${({ theme }) => theme.primary[500]};
  align-items: center;
  justify-content: center;
`

export const PromoInfo = styled.View`
  flex: 1;
  gap: 4px;
`

export const PromoTitle = styled.Text`
  ${HeadingSix}
  color: ${({ theme }) => theme.other.white};
`

export const PromoDesc = styled.Text`
  ${ParagraphM}
  color: ${({ theme }) => theme.greyscale[500]};
`
