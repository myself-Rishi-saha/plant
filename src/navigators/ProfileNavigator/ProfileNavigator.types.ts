export type ProfileStackParamList = {
  Profile: undefined
  EditProfile: undefined
  Addresses: undefined
  EditAddress: {
    id?: number
    type: 'add' | 'edit'
  }
  NotificationSettings: undefined
  Notifications: undefined
  Payments: undefined
  AddNewCard: undefined
  Security: undefined
  CreateNewPIN:
    | {
        isChangePin?: boolean
      }
    | undefined
  Language: undefined
  PrivacyPolicy: undefined
  HelpCenter: undefined
  InviteFriends: undefined
  CustomerService: undefined
}
