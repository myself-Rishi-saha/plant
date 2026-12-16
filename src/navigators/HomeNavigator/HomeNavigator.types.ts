export type HomeStackParamList = {
  Home: undefined
  Search: {
    selectedFilters?: {
      category?: string
      sortBy?: string
      rating?: number
      offerType?: string
    }
  }
  Notifications: undefined
  Wishlist: undefined
  MostPopular: undefined
  Product: {
    id: number
  }
  Reviews: {
    name?: string
    productId: number
    reviewsAmount: number
    averageRating?: number
  }
  FillProfile: undefined
}
