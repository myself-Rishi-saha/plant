import * as CheckoutStyled from '../Checkout/Checkout.styles'
import * as Styled from './ChooseShipping.styles'

import React, { useContext, useEffect, useState } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import BottomSheet from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import { CartStackParamList } from 'src/navigators/CartNavigator/CartNavigator.types'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { FlatList, View } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { MiniCard } from 'src/components/Elements/MiniCard'
import { Shadow } from 'react-native-shadow-2'
import { ShippingTypeType } from 'src/types/shippingTypes'
import { StackScreenProps } from '@react-navigation/stack'
import { formatShippingEta } from 'src/utils/shippingEta'
import { getShippingTypes } from 'src/api/shippingTypes'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const ChooseShipping = ({
  navigation,
  route,
}: StackScreenProps<CartStackParamList, 'ChooseShipping'>) => {
  const insets = useSafeAreaInsets()
  const [selectedShippingType, setSelectedShippingType] =
    useState<ShippingTypeType | null>(null)
  const [shippingTypes, setShippingTypes] = useState<ShippingTypeType[] | []>(
    []
  )
  const { setLoading, loading } = useContext(AppContext)

  const Params = route.params

  const changeShippingType = (shippingType: ShippingTypeType) => {
    setSelectedShippingType({ ...shippingType })
  }

  useEffect(() => {
    if (!Params?.ShippingType) return
    setSelectedShippingType(Params?.ShippingType)
  }, [Params])

  useEffect(() => {
    const getAllShippingTypes = async () => {
      setLoading(true)
      const { data, error } = await getShippingTypes()

      setShippingTypes((data as ShippingTypeType[]) || [])
      setLoading(false)
    }
    getAllShippingTypes()
  }, [])

  return (
    <View style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}>
      <FlatList
        contentContainerStyle={{
          padding: 24,
          gap: 20,
          paddingBottom: 140 + insets.bottom,
        }}
        data={shippingTypes}
        keyExtractor={(item, index) => String(item.id ?? index)}
        refreshing={Boolean(loading)}
        renderItem={({ item }: { item: ShippingTypeType }) => (
          <MiniCard
            style={{ paddingHorizontal: 18, paddingVertical: 18, gap: 14 }}
            onPress={() => changeShippingType(item)}
          >
            <Shadow
              style={{ borderRadius: 26 }}
              distance={6}
              startColor={`${theme.primary[500]}20`}
              endColor={`${theme.primary[500]}20`}
            >
              <Styled.ShippingTypeIcon>
                <MaterialCommunityIcons
                  name={item.icon_name as any}
                  size={24}
                  color="white"
                />
              </Styled.ShippingTypeIcon>
            </Shadow>
            <Styled.ShippingTypeInfo>
              <Styled.ShippingTypeTitle numberOfLines={1}>
                {item.title}
              </Styled.ShippingTypeTitle>
              <Styled.ShippingTypeDesc numberOfLines={2}>
                {formatShippingEta(item.estimated_arrival_time)}
              </Styled.ShippingTypeDesc>
            </Styled.ShippingTypeInfo>
            <Styled.ShippingTypePrice>
              ₹{item.price?.toLocaleString('en-IN')}
            </Styled.ShippingTypePrice>
            <Checkbox
              disableBuiltInState
              isChecked={selectedShippingType?.title === item.title}
              onPress={() => changeShippingType(item)}
              size={22}
              rounded
            />
          </MiniCard>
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
            disabled={!selectedShippingType?.title}
            onPress={() =>
              navigation.navigate('Checkout', {
                ShippingType: selectedShippingType,
              })
            }
          >
            Apply
          </Button>
        </CheckoutStyled.BottomSheetContainer>
      </BottomSheet>
    </View>
  )
}
