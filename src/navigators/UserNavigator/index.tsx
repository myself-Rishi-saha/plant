import { Bag } from 'src/assets/svg/Bag'
import { Cart } from 'src/assets/svg/Cart'
import CartNavigator from '../CartNavigator'
import { FillProfile } from 'src/pages/User/FillProfile'
import { Home as HomeIcon } from 'src/assets/svg/Home'
import HomeNavigator from '../HomeNavigator'
import OrdersNavigator from '../OrdersNavigator'
import { Platform, ViewStyle } from 'react-native'
import { UserTabBarStyle, getUserTabBarStyle } from 'src/constants/tabBarStyle'
import ProfileNavigator from '../ProfileNavigator'
import React from 'react'
import { ResetPassword } from 'src/pages/User/ResetPassword'
import { UserBottomStackParamList } from './UserNavigator.types'
import { User as UserIcon } from 'src/assets/svg/User'
import { Wallet } from 'src/pages/User/Wallet'
import { Wallet as WalletIcon } from 'src/assets/svg/Wallet'
import WalletNavigator from '../WalletNavigator'
import {
  BottomTabBar,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const { Navigator, Screen } =
  createBottomTabNavigator<UserBottomStackParamList>()

const UserNavIconProps = ({ focused, color }) => ({
  fill: focused ? color : 'transparent',
  width: 19,
  height: 20,
  stroke: color,
  transparentColor: theme.darkColors.dark1,
})

export { UserTabBarStyle, getUserTabBarStyle }

const UserNavigator = () => {
  const insets = useSafeAreaInsets()
  const dynamicTabBarStyle = getUserTabBarStyle(insets.bottom)

  return (
    <Navigator
      initialRouteName="HomeNav"
      tabBar={(props) => {
        const focusedRoute = props.state.routes[props.state.index]
        const focusedDescriptor = props.descriptors[focusedRoute.key]
        const currentTabBarStyle =
          (focusedDescriptor?.options?.tabBarStyle as Record<string, any>) || {}
        const mergedDescriptors = {
          ...props.descriptors,
          [focusedRoute.key]: {
            ...focusedDescriptor,
            options: {
              ...focusedDescriptor.options,
              tabBarStyle: {
                ...dynamicTabBarStyle,
                ...currentTabBarStyle,
              } as ViewStyle,
            },
          },
        }
        return <BottomTabBar {...props} descriptors={mergedDescriptors} />
      }}
      screenOptions={({ route }) => {
        const toExclude: (typeof route.name)[] = [
          'ResetPassword',
          'FillProfile',
        ]
        return {
          tabBarButton: toExclude.includes(route.name)
            ? () => {
                return null
              }
            : undefined,
          tabBarStyle: dynamicTabBarStyle as any,
          tabBarItemStyle: {
            borderRadius: 20,
            maxWidth: 58,
            ...(Platform.OS === 'ios' ? { gap: 0, paddingBottom: 5 } : {}),
          },
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: theme.primary[500],
          tabBarInactiveTintColor: theme.greyscale[500],
        }
      }}
    >
      <Screen
        options={{
          headerShown: false,
          tabBarIcon: (props) => <HomeIcon {...UserNavIconProps(props)} />,
          title: 'Home',
          tabBarStyle: { display: 'none' },
        }}
        name="HomeNav"
        component={HomeNavigator}
      />
      <Screen
        options={{ headerLeft: () => <></>, headerTitle: 'Fill Your Profile' }}
        name="FillProfile"
        component={FillProfile}
      />
      <Screen
        options={{
          title: 'Create New Password',
          tabBarStyle: { display: 'none' },
        }}
        name="ResetPassword"
        component={ResetPassword}
      />
      <Screen
        options={{
          headerShown: false,
          title: 'Cart',
          tabBarIcon: (props) => <Bag {...UserNavIconProps(props)} />,
        }}
        name="CartNav"
        component={CartNavigator}
      />
      <Screen
        options={{
          headerShown: false,
          title: 'Orders',
          tabBarIcon: (props) => <Cart {...UserNavIconProps(props)} />,
        }}
        name="OrdersNav"
        component={OrdersNavigator}
      />
      <Screen
        options={{
          headerShown: false,
          title: 'Wallet',
          tabBarIcon: (props) => <WalletIcon {...UserNavIconProps(props)} />,
        }}
        name="WalletNav"
        component={WalletNavigator}
      />
      <Screen
        options={{
          headerShown: false,
          title: 'Profile',
          tabBarIcon: (props) => <UserIcon {...UserNavIconProps(props)} />,
        }}
        name="ProfileNav"
        component={ProfileNavigator}
      />
    </Navigator>
  )
}

export default UserNavigator
