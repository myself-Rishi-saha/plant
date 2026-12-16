import { MaskedTextInput } from 'react-native-mask-text'
import styled from 'styled-components/native'

export const IconWrap = styled.View`
  flex-shrink: 0;
  padding-right: 20px;
`

export const LeftIconWrap = styled.View`
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
`

export const StyledMaskedTextInput = styled(MaskedTextInput)`
  flex: 1;
  min-width: 0px;
  color: ${({ theme }) => theme.other.white};
  font-size: 14px;
`

export const StyledInput = styled.TextInput`
  font-size: 14px;
  flex: 1;
  min-width: 0px;
  color: ${({ theme }) => theme.greyscale[50]};
`

export const InputWrap = styled.View<{
  leftIcon?: boolean
  rightIcon?: boolean
}>`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex: 1;
  min-width: 0px;
  gap: 12px;

  padding-right: 20px;
  padding-left: 20px;
`

export const TextError = styled.Text`
  color: ${({ theme }) => theme.status.error};
`

export const Wrapper = styled.View<{
  leftIcon?: boolean
  rightIcon?: boolean
  error: boolean
  focused: boolean
}>`
  background-color: ${({ theme, focused }) =>
    focused ? 'rgba(1, 183, 99, 0.08)' : theme.darkColors.dark2};
  ${({ theme, error }) => error && `border: 1px solid ${theme.status.error}`};
  border-radius: 16px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  border: ${({ focused, theme }) =>
    focused
      ? `1.5px solid ${theme.primary[500]}`
      : `1px solid ${theme.darkColors.dark2}`};

  padding-right: ${({ rightIcon }) => (rightIcon ? '20px' : '0px')};
`

export const Container = styled.View`
  display: flex;
  gap: 7px;
  width: 100%;
`
