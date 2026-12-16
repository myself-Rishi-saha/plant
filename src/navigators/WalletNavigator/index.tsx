import { AllTransactions } from 'src/pages/User/Wallet/AllTransactions'
import { ChooseAmount } from 'src/pages/User/Wallet/ChooseAmount'
import { EReceipt } from 'src/pages/User/Wallet/EReceipt'
import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { Logo } from 'src/assets/svg/Leaf'
import React from 'react'
import { TopUpPaymentMethod } from 'src/pages/User/Wallet/TopUpPaymentMethod'
import { Wallet } from 'src/pages/User/Wallet'
import { WalletStackParamList } from './WalletNavigator.types'
import { createStackNavigator } from '@react-navigation/stack'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { useHideTab } from 'src/hooks/useHideTab'

const { Navigator, Screen } = createStackNavigator<WalletStackParamList>()
const routesWithoutTabs = ['ChooseAmount', 'TopUpPaymentMethod', 'EReceipt']
const WalletNavigator = () => {
  useHideTab({ routesToHideTab: routesWithoutTabs })
  return (
    <Navigator
      initialRouteName="MyWallet"
      screenOptions={defaultStackScreenOptions}
    >
      <Screen
        options={{
          title: 'My E-Wallet',
          headerLeft: () => <Logo width={20} height={24} />,
          headerRight: () => <HeaderActions showSearch showMore />,
          headerLeftContainerStyle: {
            maxWidth: 43,
            width: '100%',
            alignItems: 'flex-end',
          },
        }}
        name="MyWallet"
        component={Wallet}
      />
      <Screen
        options={{
          title: 'Top Up E-Wallet',
        }}
        name="ChooseAmount"
        component={ChooseAmount}
      />
      <Screen
        options={{
          title: 'Top Up E-Wallet',
        }}
        name="TopUpPaymentMethod"
        component={TopUpPaymentMethod}
      />
      <Screen
        options={{
          title: 'Transaction History',
        }}
        name="AllTransactions"
        component={AllTransactions}
      />
      <Screen
        options={{
          title: 'E-Receipt',
        }}
        name="EReceipt"
        component={EReceipt}
      />
    </Navigator>
  )
}
export default WalletNavigator
