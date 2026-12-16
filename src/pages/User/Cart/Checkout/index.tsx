import * as CartStyles from '../Cart.styles'
import * as Styled from './Checkout.styles'

import { Alert, Animated, Easing, FlatList, TouchableOpacity } from 'react-native'
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { AppContext } from 'src/contexts/AppContext'
import { Arrow } from 'src/assets/svg/Arrow'
import { BoldArrow } from 'src/assets/svg/BoldArrow'
import BottomSheet from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import {
  CartStackParamList,
  PromoOfferType,
} from 'src/navigators/CartNavigator/CartNavigator.types'
import { EditPen } from 'src/assets/svg/EditPen'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { MiniCard } from 'src/components/Elements/MiniCard'
import { MiniProduct } from 'src/components/Elements/MiniProduct'
import { PLANTON_PROMOS } from '../AddPromo'
import { Shadow } from 'react-native-shadow-2'
import { ShippingAddressType } from 'src/types/shippingAddress'
import { ShippingTypeType } from 'src/types/shippingTypes'
import { StackScreenProps } from '@react-navigation/stack'
import { getProductsFromCart } from 'src/api/cart'
import { getShippingAddresses } from 'src/api/shippingAddresses'
import { productWithQuantityType } from 'src/types/product'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const Checkout = ({
  navigation,
  route,
}: StackScreenProps<CartStackParamList, 'Checkout'>) => {
  const insets = useSafeAreaInsets()
  const [cartProducts, setCartProducts] = useState<
    productWithQuantityType[] | []
  >([])
  const [loading, setLoading] = useState(false)
  const [dots, setDots] = useState('.')
  const [selectedShippingAddress, setSelectedShippingAddress] =
    useState<ShippingAddressType | null>(null)
  const [selectedShippingType, setSelectedShippingType] =
    useState<ShippingTypeType | null>(null)
  const [selectedPromo, setSelectedPromo] = useState<PromoOfferType | null>(
    null
  )
  const [promoCodeInput, setPromoCodeInput] = useState('')
  const slideInAnim = useRef(new Animated.Value(-200)).current
  const { user, setModalErrorText } = useContext(AppContext)
  const Params = route.params

  const slidInAnimationHandler = useMemo(() => {
    return Animated.timing(slideInAnim, {
      toValue: 0,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    })
  }, [slideInAnim])

  const totalCost = useMemo(() => {
    if (cartProducts?.length === 0) return 0
    let newTotalCost = 0
    cartProducts.forEach((product: productWithQuantityType) => {
      newTotalCost += product.quantity * product.price
    })
    return newTotalCost
  }, [cartProducts])

  const promoDiscount = useMemo(() => {
    if (!selectedPromo || !totalCost) return 0
    const raw = Math.round((totalCost * selectedPromo.discountPercent) / 100)
    return selectedPromo.maxDiscount
      ? Math.min(raw, selectedPromo.maxDiscount)
      : raw
  }, [selectedPromo, totalCost])

  const calculateEtaDate = (eta?: string | null) => {
    if (!eta) return ''
    const days = eta.split('-')
    const todaysDate = new Date()
    const todaysMonth = todaysDate.toLocaleString('en-US', { month: 'short' })
    return `Estimated Arrival, ${todaysMonth} ${
      todaysDate.getDate() + Number(days[0] || 0)
    }-${todaysDate.getDate() + Number(days[1] || 0)}`
  }

  useEffect(() => {
    if (Params?.ShippingAddress)
      setSelectedShippingAddress(Params?.ShippingAddress)
    if (Params?.ShippingType) setSelectedShippingType(Params?.ShippingType)
    if (Params?.Promo !== undefined) {
      setSelectedPromo(Params.Promo)
      setPromoCodeInput('')
    }
  }, [Params?.ShippingAddress, Params?.ShippingType, Params?.Promo])

  useEffect(() => {
    if (!loading) return
    const interval =
      !loading &&
      setInterval(() => {
        setDots((prevDots) => {
          if (prevDots.length === 3) {
            return '.'
          } else {
            return prevDots + '.'
          }
        })
      }, 500)

    return () => clearInterval(interval)
  }, [loading])

  const toggleLoading = () => {
    setLoading((prev) => {
      if (prev) {
        slidInAnimationHandler.reset()
        return false
      } else {
        slidInAnimationHandler.start()
        return true
      }
    })
  }

  const getCartProducts = useCallback(async () => {
    toggleLoading()
    const { data, error } = await getProductsFromCart()
    if (error) {
      setModalErrorText(
        `There was an error when trying to get your cart items. Error code: ${error?.code}`
      )
      navigation.navigate('Cart')
    }
    if (!data && (data as productWithQuantityType[])?.length <= 0)
      navigation.navigate('Cart')

    setCartProducts((data as productWithQuantityType[]) || [])
    toggleLoading()
  }, [])

  useEffect(() => {
    getCartProducts()
    if (user?.id) {
      getShippingAddresses({ userId: user.id, limit: 1 }).then(({ data }) => {
                if (data && data.length > 0) {
                  const firstValid = data.find(
                    (addr) => Boolean(addr.title?.trim() || addr.address?.trim())
                  )
                  if (firstValid) {
                    setSelectedShippingAddress((prev) => prev || firstValid)
                  }
                }
      })
    }
  }, [user?.id])

  const handlePromoCodeSubmit = () => {
    const trimmed = promoCodeInput.trim().toLowerCase()
    if (!trimmed) {
      navigation.navigate('AddPromo', { selectedPromo })
      return
    }
    const matched = PLANTON_PROMOS.find(
      (promo) =>
        promo.code.toLowerCase() === trimmed ||
        promo.title.toLowerCase() === trimmed
    )
    if (matched) {
      setSelectedPromo(matched)
      setPromoCodeInput('')
    } else {
      Alert.alert(
        'Invalid Promo Code',
        'Tap the + button to choose from available Planton promo offers.'
      )
    }
  }

  return (
    <Styled.Container>
      <CartStyles.UpdatingProducts
        style={[{ transform: [{ translateY: slideInAnim }] }]}
      >
        <CartStyles.UpdatingProductsShadow
          stretch
          containerStyle={{
            elevation: 5000,
            zIndex: 5000,
          }}
          offset={[0, 10]}
          startColor="#00000090"
          sides={{ end: false, start: false, top: false, bottom: true }}
        >
          <CartStyles.UpdatingProductsLoading />
          <CartStyles.UpdatingProductsText>
            Updating Products{dots}
          </CartStyles.UpdatingProductsText>
        </CartStyles.UpdatingProductsShadow>
      </CartStyles.UpdatingProducts>
      <FlatList
        ListHeaderComponentStyle={{ gap: 24 }}
        contentContainerStyle={{
          gap: 24,
          paddingTop: 24,
          paddingHorizontal: 24,
          paddingBottom: 120 + insets.bottom,
        }}
        style={{ width: '100%' }}
        refreshing={Boolean(loading)}
        onRefresh={getCartProducts}
        keyExtractor={(item) => String(item.id)}
        ListFooterComponentStyle={{ gap: 24 }}
        ListHeaderComponent={
          <>
            <Styled.CheckoutTitle>Shipping Address</Styled.CheckoutTitle>
            <MiniCard
              onPress={() =>
                navigation.navigate('ShippingAddress', {
                  ShippingAddress: selectedShippingAddress,
                })
              }
            >
              <Shadow
                style={{ borderRadius: 20 }}
                distance={6}
                startColor={`${theme.primary[500]}20`}
                endColor={`${theme.primary[500]}20`}
              >
                <Styled.ShippingInfoIcon>
                  <Ionicons name="location-sharp" size={20} color="white" />
                </Styled.ShippingInfoIcon>
              </Shadow>
              <Styled.ShippingInfo>
                {selectedShippingAddress?.title ||
                selectedShippingAddress?.address ? (
                  <>
                    <Styled.ShippingInfoTitle>
                      {selectedShippingAddress?.title?.trim() ||
                        'Shipping Address'}
                    </Styled.ShippingInfoTitle>
                    <Styled.ShippingInfoAddress>
                      {selectedShippingAddress?.address?.slice(0, 28)}
                    </Styled.ShippingInfoAddress>
                  </>
                ) : (
                  <Styled.ShippingInfoTitle>
                    Choose An Address
                  </Styled.ShippingInfoTitle>
                )}
              </Styled.ShippingInfo>
              {(selectedShippingAddress?.title ||
                selectedShippingAddress?.address) && <EditPen />}
            </MiniCard>
            <Styled.CheckoutTitle>Order List</Styled.CheckoutTitle>
          </>
        }
        data={cartProducts}
        renderItem={({ item }) => (
          <MiniProduct
            productInfo={item}
            initialQuantity={item.quantity}
            disableChangeQuantity
            disableDelete
          />
        )}
        ListFooterComponent={
          <>
            <Styled.Line />
            <Styled.CheckoutTitle>Choose Shipping</Styled.CheckoutTitle>
            <Styled.ChooseShippingButton
              onPress={() =>
                navigation.navigate('ChooseShipping', {
                  ShippingType: selectedShippingType,
                })
              }
            >
              {selectedShippingType?.title ? (
                <>
                  <Shadow
                    style={{ borderRadius: 22 }}
                    distance={6}
                    startColor={`${theme.primary[500]}20`}
                    endColor={`${theme.primary[500]}20`}
                  >
                    <Styled.ShippingSelectedIcon>
                      <MaterialCommunityIcons
                        name={(selectedShippingType?.icon_name as any) || 'truck'}
                        size={22}
                        color={theme.other.white}
                      />
                    </Styled.ShippingSelectedIcon>
                  </Shadow>
                  <Styled.ShippingSelectedInfo>
                    <Styled.ChooseShippingText>
                      {selectedShippingType.title}
                    </Styled.ChooseShippingText>
                    <Styled.ShippingSelectedEta>
                      {calculateEtaDate(
                        selectedShippingType.estimated_arrival_time
                      )}
                    </Styled.ShippingSelectedEta>
                  </Styled.ShippingSelectedInfo>
                  <Styled.ShippingSelectedPrice>
                    ₹{selectedShippingType.price?.toLocaleString('en-IN')}
                  </Styled.ShippingSelectedPrice>
                  <EditPen />
                </>
              ) : (
                <>
                  <MaterialCommunityIcons
                    name="truck"
                    size={24}
                    color={theme.primary[500]}
                  />
                  <Styled.ChooseShippingText>
                    Choose Shipping Type
                  </Styled.ChooseShippingText>
                  <Arrow rotation={180} />
                </>
              )}
            </Styled.ChooseShippingButton>
            <Styled.Line />
            <Styled.CheckoutTitle>Promo Code</Styled.CheckoutTitle>
            <Styled.PromoRow>
              {selectedPromo ? (
                <Styled.PromoAppliedBadge>
                  <Styled.PromoAppliedText>
                    {selectedPromo.title}
                  </Styled.PromoAppliedText>
                  <TouchableOpacity
                    onPress={() => setSelectedPromo(null)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Ionicons
                      name="close"
                      size={18}
                      color={theme.other.white}
                    />
                  </TouchableOpacity>
                </Styled.PromoAppliedBadge>
              ) : (
                <Styled.PromoInputWrap>
                  <Styled.PromoInput
                    value={promoCodeInput}
                    onChangeText={setPromoCodeInput}
                    onSubmitEditing={handlePromoCodeSubmit}
                    placeholder="Enter Promo Code"
                    placeholderTextColor={theme.greyscale[500]}
                    returnKeyType="done"
                  />
                </Styled.PromoInputWrap>
              )}
              <Styled.PromoAddButton
                onPress={() =>
                  navigation.navigate('AddPromo', { selectedPromo })
                }
              >
                <Styled.PromoAddInner>
                  <Ionicons name="add" size={22} color={theme.other.white} />
                </Styled.PromoAddInner>
              </Styled.PromoAddButton>
            </Styled.PromoRow>
            <Styled.TotalAmountContainer>
              <Styled.TotalAmountRow>
                <Styled.TotalAmountTitle>Amount</Styled.TotalAmountTitle>
                <Styled.TotalAmountValue>
                  ₹{totalCost?.toLocaleString('en-IN') ?? 0}
                </Styled.TotalAmountValue>
              </Styled.TotalAmountRow>
              <Styled.TotalAmountRow>
                <Styled.TotalAmountTitle>Shipping</Styled.TotalAmountTitle>
                <Styled.TotalAmountValue>
                  {selectedShippingType?.price !== undefined &&
                  selectedShippingType?.price !== null
                    ? `₹${selectedShippingType.price.toLocaleString('en-IN')}`
                    : `-`}
                </Styled.TotalAmountValue>
              </Styled.TotalAmountRow>
              {selectedPromo && (
                <Styled.TotalAmountRow>
                  <Styled.TotalAmountTitle>Promo</Styled.TotalAmountTitle>
                  <Styled.PromoDiscountValue>
                    - ₹{promoDiscount.toLocaleString('en-IN')}
                  </Styled.PromoDiscountValue>
                </Styled.TotalAmountRow>
              )}
              <Styled.Line />
              <Styled.TotalAmountRow>
                <Styled.TotalAmountTitle>Total</Styled.TotalAmountTitle>
                <Styled.TotalAmountValue>
                  {selectedShippingType?.price !== undefined &&
                  selectedShippingType?.price !== null &&
                  totalCost
                    ? `₹${Math.max(
                        0,
                        selectedShippingType.price + totalCost - promoDiscount
                      ).toLocaleString('en-IN')}`
                    : `-`}
                </Styled.TotalAmountValue>
              </Styled.TotalAmountRow>
            </Styled.TotalAmountContainer>
          </>
        }
      />
      <BottomSheet
        backgroundStyle={{
          backgroundColor: theme.darkColors.dark1,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderRadius: 0,
          borderTopWidth: 1,
          borderColor: theme.darkColors.dark3,
        }}
        snapPoints={[110 + insets.bottom]}
        enableOverDrag={false}
        handleStyle={{ display: 'none' }}
      >
        <Styled.BottomSheetContainer
          style={{ paddingBottom: 24 + insets.bottom }}
        >
          <Button
            shadowProps={{
              style: { borderRadius: 20 },
              containerStyle: { flex: 1, minWidth: undefined },
            }}
            enableShadow={
              Boolean(
                selectedShippingAddress?.title ||
                  selectedShippingAddress?.address
              ) &&
              selectedShippingType?.title &&
              !loading
            }
            loading={loading}
            disabled={
              cartProducts.length <= 0 ||
              loading ||
              (!selectedShippingAddress?.title &&
                !selectedShippingAddress?.address) ||
              !selectedShippingType
            }
            onPress={() =>
              navigation.navigate('PaymentMethods', {
                amount: totalCost,
                shipping: selectedShippingType?.price ?? 0,
                promoTitle: selectedPromo?.title,
                promoDiscount,
                total: Math.max(
                  0,
                  totalCost + (selectedShippingType?.price ?? 0) - promoDiscount
                ),
                items: cartProducts,
              })
            }
          >
            Continue to Payment
            <Styled.CheckoutBoldArrow>
              <BoldArrow />
            </Styled.CheckoutBoldArrow>
          </Button>
        </Styled.BottomSheetContainer>
      </BottomSheet>
    </Styled.Container>
  )
}
