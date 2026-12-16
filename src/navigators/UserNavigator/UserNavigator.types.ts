export type UserBottomStackParamList = {
  HomeNav: undefined
  ResetPassword: undefined
  FillProfile: {
    title?: string
  }
  CreateNewPIN:
    | {
        isChangePin?: boolean
      }
    | undefined
  SetFingerprint: undefined
  CartNav: undefined
  OrdersNav: undefined
  WalletNav: undefined
  ProfileNav: undefined
}
