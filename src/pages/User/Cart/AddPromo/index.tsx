import * as CheckoutStyled from '../Checkout/Checkout.styles'
import * as Styled from './AddPromo.styles'

import { FlatList, TouchableOpacity } from 'react-native'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useLayoutEffect, useMemo, useState } from 'react'

import BottomSheet from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import { CartStackParamList } from 'src/navigators/CartNavigator/CartNavigator.types'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { MiniCard } from 'src/components/Elements/MiniCard'
import { PromoOfferType } from 'src/navigators/CartNavigator/CartNavigator.types'
import { StackScreenProps } from '@react-navigation/stack'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const PLANTON_PROMOS: PromoOfferType[] = [
  {
    id: 'special-25',
    title: 'Special 25% Off',
    description: 'Special promo only today!',
    code: 'PLANTON25',
    discountPercent: 25,
    maxDiscount: 600,
  },
  {
    id: 'discount-30',
    title: 'Discount 30% Off',
    description: 'New user special promo',
    code: 'GREEN30',
    discountPercent: 30,
    maxDiscount: 800,
  },
  {
    id: 'welcome-20',
    title: 'Planton Welcome 20% Off',
    description: 'Save up to ₹500 on orders above ₹999',
    code: 'WELCOME20',
    discountPercent: 20,
    maxDiscount: 500,
  },
  {
    id: 'monsoon-40',
    title: 'Discount 40% Off',
    description: 'Special promo only valid today',
    code: 'MONSOON40',
    discountPercent: 40,
    maxDiscount: 1000,
  },
  {
    id: 'festive-35',
    title: 'Discount 35% Off',
    description: 'Festive Planton green deal',
    code: 'FESTIVE35',
    discountPercent: 35,
    maxDiscount: 900,
  },
]

export const AddPromo = ({
  navigation,
  route,
}: StackScreenProps<CartStackParamList, 'AddPromo'>) => {
  const insets = useSafeAreaInsets()
  const [selectedPromo, setSelectedPromo] = useState<PromoOfferType | null>(
    route.params?.selectedPromo ?? null
  )
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            setShowSearch((prev) => {
              if (prev) setSearchQuery('')
              return !prev
            })
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ paddingRight: 20 }}
        >
          <Ionicons
            name={showSearch ? 'close' : 'search-outline'}
            size={24}
            color={theme.other.white}
          />
        </TouchableOpacity>
      ),
    })
  }, [navigation, showSearch])

  const filteredPromos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return PLANTON_PROMOS
    return PLANTON_PROMOS.filter(
      (promo) =>
        promo.title.toLowerCase().includes(q) ||
        promo.code.toLowerCase().includes(q) ||
        promo.description.toLowerCase().includes(q)
    )
  }, [searchQuery])

  return (
    <Styled.Container>
      {showSearch && (
        <Styled.SearchWrap>
          <Styled.SearchBox focused={searchQuery.length > 0}>
            <Ionicons
              name="search-outline"
              size={20}
              color={theme.greyscale[500]}
            />
            <Styled.SearchInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search promo code or offer..."
              placeholderTextColor={theme.greyscale[500]}
              autoFocus
            />
          </Styled.SearchBox>
        </Styled.SearchWrap>
      )}
      <FlatList
        data={filteredPromos}
        keyExtractor={(item) => item.id}
        refreshing={Boolean(false)}
        contentContainerStyle={{
          padding: 24,
          gap: 20,
          paddingBottom: 130 + insets.bottom,
        }}
        renderItem={({ item }) => {
          const isSelected = selectedPromo?.id === item.id
          return (
            <MiniCard onPress={() => setSelectedPromo(item)}>
              <Styled.PromoIconOuter>
                <Styled.PromoIconInner>
                  <MaterialCommunityIcons
                    name="ticket-percent"
                    size={22}
                    color={theme.other.white}
                  />
                </Styled.PromoIconInner>
              </Styled.PromoIconOuter>
              <Styled.PromoInfo>
                <Styled.PromoTitle>{item.title}</Styled.PromoTitle>
                <Styled.PromoDesc>{item.description}</Styled.PromoDesc>
              </Styled.PromoInfo>
              <Checkbox
                disableBuiltInState
                isChecked={isSelected}
                onPress={() => setSelectedPromo(item)}
                rounded
                size={20}
              />
            </MiniCard>
          )
        }}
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
            enableShadow={Boolean(selectedPromo)}
            disabled={!selectedPromo}
            onPress={() =>
              navigation.navigate('Checkout', {
                Promo: selectedPromo,
              })
            }
          >
            Apply
          </Button>
        </CheckoutStyled.BottomSheetContainer>
      </BottomSheet>
    </Styled.Container>
  )
}
