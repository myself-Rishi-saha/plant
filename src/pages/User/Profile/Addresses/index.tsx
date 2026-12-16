import * as ChooseShippingStyled from '../../Cart/ShippingAddress/ShippingAddress.styles'

import React, { useCallback, useEffect } from 'react'
import { FlatList, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'
import { useFocusEffect } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Shadow } from 'react-native-shadow-2'
import { getShippingAddresses } from 'src/api/shippingAddresses'
import { EditPen } from 'src/assets/svg/EditPen'
import { Button } from 'src/components/Elements/Button'
import { MiniCard } from 'src/components/Elements/MiniCard'
import { usePagination } from 'src/hooks/usePagination'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'

export const Addresses = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'Addresses'>) => {
  const insets = useSafeAreaInsets()
  const { fetchData, loading, data, nextPage, onPageRefresh } =
    usePagination(getShippingAddresses)

  useEffect(() => {
    fetchData()
  }, [])

  useFocusEffect(
    useCallback(() => {
      onPageRefresh()
    }, [])
  )

  return (
    <View style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}>
      <FlatList
        refreshing={Boolean(loading)}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 24,
          gap: 24,
          flexGrow: 1,
        }}
        data={(data || []).filter((item) =>
          Boolean(item?.title?.trim() || item?.address?.trim())
        )}
        keyExtractor={(item, index) => `${item?.id ?? index}`}
        onRefresh={() => onPageRefresh()}
        onEndReached={() => nextPage()}
        onEndReachedThreshold={0.1}
        renderItem={({ item }) => (
          <MiniCard
            onPress={() =>
              navigation.navigate('EditAddress', { id: item.id, type: 'edit' })
            }
          >
            <Shadow
              style={{ borderRadius: 20 }}
              distance={6}
              startColor={`${theme.primary[500]}20`}
              endColor={`${theme.primary[500]}20`}
            >
              <ChooseShippingStyled.ShippingInfoIcon>
                <Ionicons name="location-sharp" size={20} color="white" />
              </ChooseShippingStyled.ShippingInfoIcon>
            </Shadow>
            <ChooseShippingStyled.ShippingInfo>
              <ChooseShippingStyled.ShippingInfoTitle>
                {item?.title?.trim() || 'Shipping Address'}
              </ChooseShippingStyled.ShippingInfoTitle>
              <ChooseShippingStyled.ShippingInfoAddress>
                {item.address}
              </ChooseShippingStyled.ShippingInfoAddress>
            </ChooseShippingStyled.ShippingInfo>
            <EditPen />
          </MiniCard>
        )}
      />
      <View
        style={{
          paddingHorizontal: 24,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, 20),
          backgroundColor: theme.darkColors.dark1,
        }}
      >
        <Button
          enableShadow
          onPress={() => navigation.navigate('EditAddress', { type: 'add' })}
        >
          Add New Address
        </Button>
      </View>
    </View>
  )
}
