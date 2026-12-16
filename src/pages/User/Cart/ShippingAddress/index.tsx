import * as CheckoutStyled from '../Checkout/Checkout.styles'
import * as Styled from './ShippingAddress.styles'

import React, { useCallback, useContext, useEffect, useState } from 'react'

import { useFocusEffect } from '@react-navigation/native'

import { AppContext } from 'src/contexts/AppContext'
import BottomSheet from '@gorhom/bottom-sheet'
import BouncyCheckbox from 'react-native-bouncy-checkbox'
import { Button } from 'src/components/Elements/Button'
import { CartStackParamList } from 'src/navigators/CartNavigator/CartNavigator.types'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { EditPen } from 'src/assets/svg/EditPen'
import { FlatList } from 'react-native-gesture-handler'
import { Ionicons } from '@expo/vector-icons'
import { MiniCard } from 'src/components/Elements/MiniCard'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Shadow } from 'react-native-shadow-2'
import { ShippingAddressType } from 'src/types/shippingAddress'
import { StackScreenProps } from '@react-navigation/stack'
import { getShippingAddresses } from 'src/api/shippingAddresses'
import { theme } from 'src/styles/theme'

export const ShippingAddress = ({
  navigation,
  route,
}: StackScreenProps<CartStackParamList, 'ShippingAddress'>) => {
  const { user } = useContext(AppContext)

  const [shippingAddresses, setShippingAddresses] = useState<
    ShippingAddressType[] | []
  >([])
  const [selectedShippingAddress, setSelectedShippingAddress] =
    useState<ShippingAddressType | null>(null)

  const { setLoading, loading } = useContext(AppContext)
  const insets = useSafeAreaInsets()

  const Params = route.params

  useEffect(() => {
    if (!Params?.ShippingAddress) return
    setSelectedShippingAddress(Params?.ShippingAddress)
  }, [Params])

  useFocusEffect(
    useCallback(() => {
      let active = true
      const getUsersShippingAddresses = async () => {
        if (!user?.id) return
        setLoading(true)
        const { data } = await getShippingAddresses({ userId: user.id })
        if (!active) return
        const rawList = (data as ShippingAddressType[]) || []
        const list = rawList.filter(
          (addr) => Boolean(addr.title?.trim() || addr.address?.trim())
        )
        setShippingAddresses(list)
        setSelectedShippingAddress((prev) => {
          if (prev && list.some((a) => a.id === prev.id)) return prev
          return list[0] || null
        })
        setLoading(false)
      }
      getUsersShippingAddresses()
      return () => {
        active = false
      }
    }, [user?.id])
  )

  return (
    <>
      <FlatList
        contentContainerStyle={{
          padding: 20,
          gap: 30,
          paddingBottom: 140 + insets.bottom,
        }}
        data={shippingAddresses}
        refreshing={Boolean(loading)}
        keyExtractor={(item, index) => String(item.id ?? index)}
        renderItem={({ item }: { item: ShippingAddressType }) => (
          <MiniCard onPress={() => setSelectedShippingAddress(item)}>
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
              <Styled.ShippingInfoTitle>
                {item?.title?.trim() || 'Shipping Address'}
              </Styled.ShippingInfoTitle>
              <Styled.ShippingInfoAddress>
                {item.address}
              </Styled.ShippingInfoAddress>
            </Styled.ShippingInfo>
            <Checkbox
              disableBuiltInState
              isChecked={
                item?.id && selectedShippingAddress?.id
                  ? item.id === selectedShippingAddress.id
                  : item?.title === selectedShippingAddress?.title
              }
              onPress={() => setSelectedShippingAddress(item)}
              rounded
              size={20}
            />
          </MiniCard>
        )}
        ListFooterComponent={() => (
          <Styled.AddNewButton
            onPress={() => navigation.navigate('EditAddress', { type: 'add' })}
          >
            Add New Address
          </Styled.AddNewButton>
        )}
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
        <CheckoutStyled.BottomSheetContainer
          style={{ paddingBottom: 24 + insets.bottom }}
        >
          <Button
            shadowProps={{
              style: { borderRadius: 20 },
              containerStyle: { flex: 1, minWidth: undefined },
            }}
            disabled={
              !selectedShippingAddress?.title && !selectedShippingAddress?.address
            }
            onPress={() =>
              navigation.navigate('Checkout', {
                ShippingAddress: selectedShippingAddress,
              })
            }
          >
            Apply
          </Button>
        </CheckoutStyled.BottomSheetContainer>
      </BottomSheet>
    </>
  )
}
