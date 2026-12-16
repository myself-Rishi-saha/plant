import React from 'react'
import { TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { createStackNavigator } from '@react-navigation/stack'
import styled from 'styled-components/native'

import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { useHideTab } from 'src/hooks/useHideTab'
import { Home } from 'src/pages/User/Home'
import { MostPopular } from 'src/pages/User/Home/MostPopular'
import { Notifications } from 'src/pages/User/Home/Notifications'
import { Product } from 'src/pages/User/Home/Product'
import { Reviews } from 'src/pages/User/Home/Reviews'
import { Search } from 'src/pages/User/Home/Search'
import { Wishlist } from 'src/pages/User/Home/Wishlist'
import { theme } from 'src/styles/theme'
import { HomeStackParamList } from './HomeNavigator.types'

const { Navigator, Screen } = createStackNavigator<HomeStackParamList>()
const routesWithoutTabs = [
  'FillProfile',
  'MostPopular',
  'Notifications',
  'Product',
  'Reviews',
  'Search',
  'Wishlist',
]

const HomeNavigator = () => {
  useHideTab({ routesToHideTab: routesWithoutTabs })
  return (
    <Navigator
      screenOptions={{
        ...defaultStackScreenOptions,
        headerRightContainerStyle: {
          display: 'flex',
          justifyContent: 'center',
          marginRight: 4,
        },
        headerBackTitle: ' ',
      }}
      initialRouteName={'Home'}
    >
      <Screen options={{ headerShown: false }} name="Home" component={Home} />
      <Screen options={{ headerShown: false }} name="Search" component={Search} />
      <Screen
        options={{
          title: 'Notification',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="Notifications"
        component={Notifications}
      />
      <Screen
        options={{
          title: 'My Wishlist',
          headerRight: () => <HeaderActions showSearch />,
        }}
        name="Wishlist"
        component={Wishlist}
      />
      <Screen
        options={{
          title: 'Most Popular',
          headerRight: () => <HeaderActions showSearch />,
        }}
        name="MostPopular"
        component={MostPopular}
      />
      <Screen
        options={({ navigation }) => ({
          headerTitle: '',
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={{
                marginLeft: 20,
                width: 32,
                height: 32,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color={theme.other.white}
              />
            </TouchableOpacity>
          ),
        })}
        name="Product"
        component={Product}
      />
      <Screen
        options={({ route }) => {
          const reviewsAmount = route?.params?.reviewsAmount ?? 0
          const averageRating = route?.params?.averageRating
          const formattedCount = reviewsAmount.toLocaleString('en-IN')
          return {
            title: averageRating
              ? `${Number(averageRating).toFixed(1)} (${formattedCount} reviews)`
              : `Reviews (${formattedCount})`,
            headerRight: () => <HeaderActions showSearch />,
          }
        }}
        name="Reviews"
        component={Reviews}
      />
    </Navigator>
  )
}

const Tabbar = styled.View``

export default HomeNavigator
