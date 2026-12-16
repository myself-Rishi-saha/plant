import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { Logo } from 'src/assets/svg/Leaf'
import { Orders } from 'src/pages/User/Orders'
import { OrdersStackParamList } from './OrdersNavigator.types'
import React from 'react'
import { TrackOrder } from 'src/pages/User/Orders/TrackOrder'
import { createStackNavigator } from '@react-navigation/stack'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { useHideTab } from 'src/hooks/useHideTab'

const { Navigator, Screen } = createStackNavigator<OrdersStackParamList>()
const routesWithoutTabs = ['TrackOrder']
const OrdersNavigator = () => {
  useHideTab({ routesToHideTab: routesWithoutTabs })
  return (
    <Navigator
      initialRouteName="MyOrders"
      screenOptions={defaultStackScreenOptions}
    >
      <Screen
        options={{
          title: 'My Orders',
          headerLeft: () => <Logo width={20} height={24} />,
          headerRight: () => <HeaderActions showSearch showMore />,
          headerLeftContainerStyle: {
            maxWidth: 43,
            width: '100%',
            alignItems: 'flex-end',
          },
        }}
        name="MyOrders"
        component={Orders}
      />
      <Screen
        options={{
          title: 'Track Order',
          headerRight: () => <HeaderActions showSearch />,
        }}
        name="TrackOrder"
        component={TrackOrder}
      />
    </Navigator>
  )
}
export default OrdersNavigator
