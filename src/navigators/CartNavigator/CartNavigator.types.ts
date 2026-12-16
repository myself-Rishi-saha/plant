import { ShippingAddressType } from 'src/types/shippingAddress'
import { ShippingTypeType } from 'src/types/shippingTypes'
import { productWithQuantityType } from 'src/types/product'

export type PromoOfferType = {
  id: string
  title: string
  description: string
  code: string
  discountPercent: number
  maxDiscount?: number
}

export type CartStackParamList = {
  Cart: undefined
  Checkout: {
    ShippingType?: ShippingTypeType
    ShippingAddress?: ShippingAddressType
    Promo?: PromoOfferType | null
  }
  ChooseShipping: {
    ShippingType?: ShippingTypeType
  }
  ShippingAddress: {
    ShippingAddress?: ShippingAddressType
  }
  EditAddress: {
    id?: number
    type: 'edit' | 'add'
  }
  AddPromo: {
    selectedPromo?: PromoOfferType | null
  }
  PaymentMethods:
    | {
        amount?: number
        shipping?: number
        promoTitle?: string
        promoDiscount?: number
        total?: number
        items?: productWithQuantityType[]
      }
    | undefined
}
