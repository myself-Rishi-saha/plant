import React from 'react'
import { Alert, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { createStackNavigator } from '@react-navigation/stack'
import { Logo } from 'src/assets/svg/Leaf'
import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { defaultStackScreenOptions } from 'src/constants/stackScreenOptions'
import { useHideTab } from 'src/hooks/useHideTab'
import { FillProfile } from 'src/pages/User/FillProfile'
import { Profile } from 'src/pages/User/Profile'
import { AddNewCard } from 'src/pages/User/Profile/AddNewCard'
import { Addresses } from 'src/pages/User/Profile/Addresses'
import { CustomerService } from 'src/pages/User/Profile/CustomerService'
import { EditAddress } from 'src/pages/User/Profile/EditAddress'
import { HelpCenter } from 'src/pages/User/Profile/HelpCenter'
import { InviteFriends } from 'src/pages/User/Profile/InviteFriends'
import { Language } from 'src/pages/User/Profile/Language'
import { NotificationSettings } from 'src/pages/User/Profile/NotificationSettings'
import { Payments } from 'src/pages/User/Profile/Payments'
import { PrivacyPolicy } from 'src/pages/User/Profile/PrivacyPolicy'
import { Security } from 'src/pages/User/Profile/Security'
import { CreateNewPIN } from 'src/pages/User/SetupSecurity/CreateNewPIN'
import { theme } from 'src/styles/theme'
import { ProfileStackParamList } from './ProfileNavigator.types'

const { Navigator, Screen } = createStackNavigator<ProfileStackParamList>()

const routesWithoutTabs = [
  'EditProfile',
  'Addresses',
  'EditAddress',
  'NotificationSettings',
  'Payments',
  'AddNewCard',
  'Security',
  'CreateNewPIN',
  'Language',
  'PrivacyPolicy',
  'HelpCenter',
  'InviteFriends',
  'CustomerService',
]

const ProfileNavigator = () => {
  useHideTab({ routesToHideTab: routesWithoutTabs })

  return (
    <Navigator
      initialRouteName="Profile"
      screenOptions={{
        ...defaultStackScreenOptions,
        headerBackTitle: ' ',
      }}
    >
      <Screen
        options={{
          headerLeft: () => <Logo width={20} height={24} />,
          headerRight: () => <HeaderActions showMore />,
          headerLeftContainerStyle: {
            maxWidth: 43,
            width: '100%',
            alignItems: 'flex-end',
          },
        }}
        name="Profile"
        component={Profile}
      />
      <Screen
        options={{
          title: 'Edit Profile',
        }}
        name="EditProfile"
        component={FillProfile}
      />
      <Screen
        options={{
          title: 'Address',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="Addresses"
        component={Addresses}
      />
      <Screen
        options={{
          title: 'Add New Address',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="EditAddress"
        component={EditAddress}
      />
      <Screen
        options={{
          title: 'Notification',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="NotificationSettings"
        component={NotificationSettings}
      />
      <Screen
        options={{
          title: 'Payment',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="Payments"
        component={Payments}
      />
      <Screen
        options={{
          title: 'Add New Card',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="AddNewCard"
        component={AddNewCard}
      />
      <Screen
        options={{
          title: 'Security',
        }}
        name="Security"
        component={Security}
      />
      <Screen
        options={{
          title: 'Create New PIN',
          headerTitleAlign: 'left',
        }}
        name="CreateNewPIN"
        component={CreateNewPIN}
      />
      <Screen
        options={{
          title: 'Language',
        }}
        name="Language"
        component={Language}
      />
      <Screen
        options={{
          title: 'Privacy Policy',
        }}
        name="PrivacyPolicy"
        component={PrivacyPolicy}
      />
      <Screen
        options={{
          title: 'Help Center',
          headerRight: () => <HeaderActions showMore />,
        }}
        name="HelpCenter"
        component={HelpCenter}
      />
      <Screen
        options={{
          title: 'Invite Friends',
        }}
        name="InviteFriends"
        component={InviteFriends}
      />
      <Screen
        options={{
          title: 'Customer Service',
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    'Planton Support',
                    'Toll-free support line: 1800-120-PLANT'
                  )
                }
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons
                  name="call-outline"
                  size={22}
                  color={theme.other.white}
                />
              </TouchableOpacity>
              <HeaderActions showMore />
            </View>
          ),
        }}
        name="CustomerService"
        component={CustomerService}
      />
    </Navigator>
  )
}

export default ProfileNavigator
