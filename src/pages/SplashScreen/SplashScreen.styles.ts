import styled from 'styled-components/native'
import { Logo } from 'src/assets/svg/Leaf'
import { Loading } from 'src/assets/animations/Loading'

export const LogoWrap = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`

export const LoadingWrap = styled.View`
  position: absolute;
  bottom: 16px;
  align-items: center;
  justify-content: center;
`

export const StyledLogo = styled(Logo)``

export const StyledLoading = styled(Loading)`
  width: 150px;
  height: 150px;
`

export const Container = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.darkColors.dark1};
`
