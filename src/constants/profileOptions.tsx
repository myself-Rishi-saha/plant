import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Bell } from 'src/assets/svg/Bell'
import { Info } from 'src/assets/svg/Info'
import { Lock } from 'src/assets/svg/Lock'
import { Logout } from 'src/assets/svg/Logout'
import { SheildCheckMark } from 'src/assets/svg/SheildCheckMark'
import { Users } from 'src/assets/svg/Users'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'

const iconColor = theme.other.white

export type ProfileOptionKind = 'nav' | 'language' | 'darkMode' | 'logout'

export interface ProfileOptionItem {
  icon: JSX.Element
  name: string
  target?: keyof ProfileStackParamList
  color?: string
  noArrow?: boolean
  kind?: ProfileOptionKind
}

export const profileOptions: ProfileOptionItem[] = [
  {
    icon: <Ionicons name="person-outline" size={22} color={iconColor} />,
    name: 'Edit Profile',
    target: 'EditProfile',
    kind: 'nav',
  },
  {
    icon: <Ionicons name="location-outline" size={22} color={iconColor} />,
    name: 'Address',
    target: 'Addresses',
    kind: 'nav',
  },
  {
    icon: <Bell width={22} height={22} stroke={iconColor} />,
    name: 'Notification',
    target: 'NotificationSettings',
    kind: 'nav',
  },
  {
    icon: <Ionicons name="wallet-outline" size={22} color={iconColor} />,
    name: 'Payment',
    target: 'Payments',
    kind: 'nav',
  },
  {
    icon: (
      <SheildCheckMark
        width={20}
        height={20}
        fill="none"
        stroke={iconColor}
      />
    ),
    name: 'Security',
    target: 'Security',
    kind: 'nav',
  },
  {
    icon: <Ionicons name="globe-outline" size={22} color={iconColor} />,
    name: 'Language',
    target: 'Language',
    kind: 'language',
  },
  {
    icon: <Ionicons name="eye-outline" size={22} color={iconColor} />,
    name: 'Dark Mode',
    noArrow: true,
    kind: 'darkMode',
  },
  {
    icon: <Lock width={20} height={20} fill="none" stroke={iconColor} />,
    name: 'Privacy Policy',
    target: 'PrivacyPolicy',
    kind: 'nav',
  },
  {
    icon: <Info width={20} height={20} fill="none" stroke={iconColor} />,
    name: 'Help Center',
    target: 'HelpCenter',
    kind: 'nav',
  },
  {
    icon: <Users width={22} height={20} fill="none" stroke={iconColor} />,
    name: 'Invite Friends',
    target: 'InviteFriends',
    kind: 'nav',
  },
  {
    icon: <Logout width={22} height={21} fill="none" />,
    name: 'Logout',
    color: theme.status.error,
    noArrow: true,
    kind: 'logout',
  },
]
