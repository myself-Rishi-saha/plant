import { Platform, ViewStyle } from 'react-native'

import { theme } from 'src/styles/theme'

export const UserTabBarStyle: ViewStyle = {
  backgroundColor: theme.darkColors.dark2,
  borderTopWidth: 1,
  borderTopColor: theme.darkColors.dark3,
  elevation: 0,
}

export const getUserTabBarStyle = (bottomInset = 0): ViewStyle => ({
  ...UserTabBarStyle,
  ...(Platform.OS !== 'ios'
    ? {
        height: 64 + bottomInset,
        paddingTop: 8,
        paddingBottom: Math.max(bottomInset, 10),
      }
    : {
        height: 60 + bottomInset,
        paddingTop: 8,
        paddingBottom: bottomInset,
      }),
})
