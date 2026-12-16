import { StackNavigationOptions } from '@react-navigation/stack'
import { theme } from 'src/styles/theme'

/**
 * Shared Stack Navigator screen options matching the Figma header styling
 * and preventing Android elevation seam lines.
 */
export const defaultStackScreenOptions: StackNavigationOptions = {
  headerStyle: {
    backgroundColor: theme.darkColors.dark1,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerShadowVisible: false,
  headerTintColor: theme.other.white,
  headerTitleStyle: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.other.white,
  },
  cardStyle: {
    backgroundColor: theme.darkColors.dark1,
  },
}
