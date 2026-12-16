import { Platform, ViewStyle } from 'react-native'

import { theme } from 'src/styles/theme'

export const UserTabBarStyle: ViewStyle = {
  display: 'flex',
  backgroundColor: theme.darkColors.dark2,
  justifyContent: 'center',
  alignItems: 'center',
  borderTopWidth: 0,
}

export const getUserTabBarStyle = (bottomInset = 0): ViewStyle => ({
  ...UserTabBarStyle,
  ...(Platform.OS !== 'ios'
    ? {
        height: 64 + bottomInset,
        paddingTop: 6,
        paddingBottom: Math.max(bottomInset, 10),
      }
    : {
        height: 60 + bottomInset,
        paddingTop: 6,
        paddingBottom: bottomInset,
      }),
})
