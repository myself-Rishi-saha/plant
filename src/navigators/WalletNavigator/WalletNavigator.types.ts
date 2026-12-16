export type EReceiptItem = {
  name: string
  image?: string
  quantity?: number
  price?: number
}

export type EReceiptData = {
  id: string | number
  transactionId: string
  barcodeDigits: string
  title: string
  subtitle?: string
  items?: EReceiptItem[]
  amount: number
  promoDiscount?: number
  total: number
  paymentMethod: string
  date: string
  status: 'Paid' | 'Pending' | 'Completed'
  category: 'Orders' | 'Top Ups'
}

export type WalletStackParamList = {
  MyWallet: undefined
  ChooseAmount: undefined
  TopUpPaymentMethod: {
    topUpAmount: number
  }
  AllTransactions: undefined
  EReceipt: {
    receipt: EReceiptData
  }
}
