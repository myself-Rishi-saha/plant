import * as Styled from './Product.styles'

import React, { useContext, useEffect, useRef, useState } from 'react'
import { Dimensions } from 'react-native'
import Carousel from 'react-native-reanimated-carousel'
import Dots from 'react-native-dots-pagination'
import { LinearGradient } from 'expo-linear-gradient'
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context'
import { StackScreenProps } from '@react-navigation/stack'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { addProductToCart } from 'src/api/cart'
import { getProduct } from 'src/api/products'
import { Bag } from 'src/assets/svg/Bag'
import { Heart } from 'src/assets/svg/Heart'
import { RatingStar } from 'src/assets/svg/RatingStar'
import { Button } from 'src/components/Elements/Button'
import { Quantity } from 'src/components/Form/Elements/Quantity'
import { AppContext } from 'src/contexts/AppContext'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { theme } from 'src/styles/theme'
import { productWithRatingType } from 'src/types/product'

export const Product = ({
  route,
  navigation,
}: StackScreenProps<HomeStackParamList, 'Product'>) => {
  const { width, height } = Dimensions.get('window')
  const insets = useSafeAreaInsets()
  const imageHeight = Math.min(390, Math.round(height * 0.43))
  const [productInfo, setProductInfo] = useState<productWithRatingType | null>(
    null
  )
  const {
    addProductToFavorites,
    favoriteProducts,
    setModalErrorText,
    setLoading,
  } = useContext(AppContext)
  const carouselRef = useRef(null)
  const { id } = route.params
  const [focusedImage, setFocusedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const getProductInfo = async () => {
      setLoading(true)
      const { data, error } = await getProduct({ id })
      if (data) setProductInfo(data as productWithRatingType)
      if (error)
        setModalErrorText(
          `An error occurred while trying to get product information. error code: ${error.code}`
        )
      setLoading(false)
    }
    getProductInfo()
  }, [id])

  const handleQuantity = (type: 'add' | 'rem') => {
    if (type === 'add') setQuantity((prev) => prev + 1)
    if (type === 'rem' && quantity > 1) setQuantity((prev) => prev - 1)
  }

  const handleAddProductToCart = async () => {
    const { error } = await addProductToCart({ id, quantity })
    if (error) {
      setModalErrorText(
        `there was an error trying to add product to cart. error code: ${error.code}`
      )
    }
  }

  const totalPrice = (productInfo?.price ?? 0) * quantity

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['bottom', 'left', 'right']}
    >
      <Styled.Container
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 16,
        }}
      >
        <Styled.ProductImageContaiener>
          <LinearGradient
            colors={['rgba(24,26,32,0.55)', 'rgba(24,26,32,0.18)', 'transparent']}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: insets.top + 64,
              zIndex: 5,
            }}
            pointerEvents="none"
          />
          <Carousel
            ref={carouselRef}
            width={width}
            height={imageHeight}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            data={productInfo?.image ?? []}
            scrollAnimationDuration={1000}
            onSnapToItem={(index) => setFocusedImage(index)}
            renderItem={({ item }) => (
              <Styled.ProductImage
                style={{ height: imageHeight }}
                resizeMode="cover"
                source={{ uri: item }}
              />
            )}
          />
          <Styled.DotsContainer>
            <Dots
              activeColor={theme.primary[500]}
              passiveColor={theme.greyscale[600]}
              alignDotsOnXAxis
              activeDotWidth={32}
              active={focusedImage}
              length={productInfo?.image?.length ?? 0}
            />
          </Styled.DotsContainer>
        </Styled.ProductImageContaiener>

        <Styled.ProductInfoContainer>
          <Styled.InfoTopBar>
            <Styled.ProductTitle>{productInfo?.name}</Styled.ProductTitle>
            <TouchableOpacity
              onPress={() =>
                productInfo && addProductToFavorites(productInfo)
              }
            >
              <Heart
                fill={
                  !!favoriteProducts.get(id)
                    ? theme.primary[500]
                    : 'transparent'
                }
                stroke={theme.primary[500]}
              />
            </TouchableOpacity>
          </Styled.InfoTopBar>

          <Styled.InfoBottomBar>
            <Styled.AmountSoldText>
              {(productInfo?.sold_amount ?? 0).toLocaleString('en-IN')} Sold
            </Styled.AmountSoldText>
            <RatingStar />
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Reviews', {
                  name: productInfo?.reviews_amount
                    ? `${productInfo?.average_rating ?? 0} (${productInfo?.reviews_amount?.toLocaleString('en-IN')} reviews)`
                    : 'Reviews',
                  productId: productInfo?.id ?? id,
                  reviewsAmount: productInfo?.reviews_amount ?? 0,
                })
              }
            >
              <Styled.ReviewText>
                {productInfo?.average_rating ?? 0} (
                {(productInfo?.reviews_amount ?? 0).toLocaleString('en-IN')}{' '}
                reviews)
              </Styled.ReviewText>
            </TouchableOpacity>
          </Styled.InfoBottomBar>

          <Styled.InfoTitle>Description</Styled.InfoTitle>
          <Styled.Description>{productInfo?.description}</Styled.Description>

          <Styled.QuantityContainer>
            <Styled.InfoTitle>Quantity</Styled.InfoTitle>
            <Quantity handleQuantity={handleQuantity} value={quantity} />
          </Styled.QuantityContainer>
        </Styled.ProductInfoContainer>
      </Styled.Container>

      <Styled.PurchaseContainer>
        <Styled.PriceContainer>
          <Styled.PriceTitle>Total price</Styled.PriceTitle>
          <Styled.PriceValue>
            ₹{totalPrice.toLocaleString('en-IN')}
          </Styled.PriceValue>
        </Styled.PriceContainer>
        <Button
          shadowProps={{ containerStyle: { flex: 1 } }}
          enableShadow={true}
          onPress={handleAddProductToCart}
        >
          <Styled.ButtonContent>
            <Bag fill={theme.other.white} />
            <Styled.PurchaseText>Add to Cart</Styled.PurchaseText>
          </Styled.ButtonContent>
        </Button>
      </Styled.PurchaseContainer>
    </SafeAreaView>
  )
}
