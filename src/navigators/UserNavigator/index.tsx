import { Arrow } from 'src/assets/svg/Arrow'
import { Bag } from 'src/assets/svg/Bag'
import { Cart } from 'src/assets/svg/Cart'
import CartNavigator from '../CartNavigator'
import { CreateNewPIN } from 'src/pages/User/SetupSecurity/CreateNewPIN'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { FillProfile } from 'src/pages/User/FillProfile'
import { Home as HomeIcon } from 'src/assets/svg/Home'
import HomeNavigator from '../HomeNavigator'
import OrdersNavigator from '../OrdersNavigator'
import { Platform, TouchableOpacity, ViewStyle } from 'react-native'
import { UserTabBarStyle, getUserTabBarStyle } from 'src/constants/tabBarStyle'
import ProfileNavigator from '../ProfileNavigator'
import React from 'react'
import { ResetPassword } from 'src/pages/User/ResetPassword'
import { SetFingerprint } from 'src/pages/User/SetupSecurity/SetFingerprint'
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
          'CreateNewPIN',
          'SetFingerprint',
        ]
        return {
          headerStyle: defaultStackScreenOptions.headerStyle,
          headerShadowVisible: defaultStackScreenOptions.headerShadowVisible,
          headerTintColor: defaultStackScreenOptions.headerTintColor,
          headerTitleStyle: defaultStackScreenOptions.headerTitleStyle,
          tabBarButton: toExclude.includes(route.name)
            ? () => {
                return null
              }
            : undefined,
          tabBarStyle: dynamicTabBarStyle as any,
          tabBarItemStyle: {
            borderRadius: 20,
            flex: 1,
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
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Fill Your Profile',
          headerTitleAlign: 'left',
          headerLeft: () =>
            navigation.canGoBack() ? (
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{ paddingLeft: 20, paddingRight: 8 }}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Arrow />
              </TouchableOpacity>
            ) : (
              <></>
            ),
          tabBarStyle: { display: 'none' },
        })}
        name="FillProfile"
        component={FillProfile}
      />
      <Screen
        options={({ navigation }) => ({
          headerShown: true,
          title: 'Create New PIN',
          headerTitleAlign: 'left',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() =>
                navigation.canGoBack()
                  ? navigation.goBack()
                  : navigation.navigate('FillProfile', {})
              }
              style={{ paddingLeft: 20, paddingRight: 8 }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Arrow />
            </TouchableOpacity>
          ),
          tabBarStyle: { display: 'none' },
        })}
        name="CreateNewPIN"
        component={CreateNewPIN}
      />
      <Screen
        options={({ navigation }) => ({
          headerShown: true,
          title: 'Set Your Fingerprint',
          headerTitleAlign: 'left',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate('CreateNewPIN')}
              style={{ paddingLeft: 20, paddingRight: 8 }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Arrow />
            </TouchableOpacity>
          ),
          tabBarStyle: { display: 'none' },
        })}
        name="SetFingerprint"
        component={SetFingerprint}
      />
      <Screen
        options={({ navigation }) => ({
          headerShown: true,
          title: 'Create New Password',
          headerTitleAlign: 'left',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() =>
                navigation.canGoBack()
                  ? navigation.goBack()
                  : navigation.navigate('HomeNav')
              }
              style={{ paddingLeft: 20, paddingRight: 8 }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Arrow />
            </TouchableOpacity>
          ),
          tabBarStyle: { display: 'none' },
        })}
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
