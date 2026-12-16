import { Alert, TouchableOpacity } from 'react-native'

import { AddPromo } from 'src/pages/User/Cart/AddPromo'
import { Cart } from 'src/pages/User/Cart'
import { CartStackParamList } from './CartNavigator.types'
import { Checkout } from 'src/pages/User/Cart/Checkout'
import { ChooseShipping } from 'src/pages/User/Cart/ChooseShipping'
import { EditAddress } from 'src/pages/User/Profile/EditAddress'
import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { Ionicons } from '@expo/vector-icons'
import { Logo } from 'src/assets/svg/Leaf'
import { PaymentMethods } from 'src/pages/User/Cart/PaymentMethods'
import React from 'react'
import { ShippingAddress } from 'src/pages/User/Cart/ShippingAddress'
import { createStackNavigator } from '@react-navigation/stack'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { theme } from 'src/styles/theme'
import { useHideTab } from 'src/hooks/useHideTab'

const { Navigator, Screen } = createStackNavigator<CartStackParamList>()
const routesWithoutTabs = [
  'Checkout',
  'ChooseShipping',
  'ShippingAddress',
  'EditAddress',
  'AddPromo',
  'PaymentMethods',
]
const CartNavigator = (props) => {
  useHideTab({ routesToHideTab: routesWithoutTabs })
  return (
    <Navigator
      initialRouteName="Cart"
      screenOptions={defaultStackScreenOptions}
    >
      <Screen
        options={{
          title: 'My Cart',
          headerLeft: () => <Logo width={20} height={24} />,
          headerRight: () => <HeaderActions showSearch />,
          headerLeftContainerStyle: {
            maxWidth: 43,
            width: '100%',
            alignItems: 'flex-end',
          },
        }}
        name="Cart"
        component={Cart}
      />
      <Screen
        options={{
          title: 'Checkout',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="Checkout"
        component={Checkout}
      />
      <Screen
        options={{
          title: 'Choose Shipping',
        }}
        name="ChooseShipping"
        component={ChooseShipping}
      />
      <Screen
        options={{
          title: 'Shipping Address',
        }}
        name="ShippingAddress"
        component={ShippingAddress}
      />
      <Screen
        options={{
          title: 'Add New Address',
        }}
        name="EditAddress"
        component={EditAddress}
      />
      <Screen
        options={{
          title: 'Add Promo',
        }}
        name="AddPromo"
        component={AddPromo}
      />
      <Screen
        options={{
          title: 'Payment Methods',
          headerRight: () => (
            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Add New Card',
                  'Manage your saved payment methods in Profile > Payment.'
                )
              }
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={{ paddingRight: 20 }}
            >
              <Ionicons
                name="add-circle-outline"
                size={24}
                color={theme.other.white}
              />
            </TouchableOpacity>
          ),
        }}
        name="PaymentMethods"
        component={PaymentMethods}
      />
    </Navigator>
  )
}
export default CartNavigator
