import * as PaymentMethodsStyled from 'src/pages/User/Cart/PaymentMethods/PaymentMethods.styles'
import * as Styled from './Payments.styles'

import React, { useCallback, useEffect, useState } from 'react'
import { FlatList } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { FontAwesome5 } from '@expo/vector-icons'
import { useFocusEffect } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getPaymentMethods } from 'src/api/paymentMethods'
import { Button } from 'src/components/Elements/Button'
import { usePagination } from 'src/hooks/usePagination'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { PaymentMethodType } from 'src/types/paymentMethod'

export const SAVED_CARDS_STORAGE_KEY = 'planton_saved_cards'

export const Payments = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'Payments'>) => {
  const insets = useSafeAreaInsets()
  const { data, fetchData, loading, nextPage, onPageRefresh } =
    usePagination(getPaymentMethods)
  const [savedCards, setSavedCards] = useState<PaymentMethodType[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  useFocusEffect(
    useCallback(() => {
      let active = true
      AsyncStorage.getItem(SAVED_CARDS_STORAGE_KEY)
        .then((raw) => {
          if (!active || !raw) return
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            setSavedCards(parsed)
          }
        })
        .catch(() => {})
      return () => {
        active = false
      }
    }, [])
  )

  const mergedMethods: PaymentMethodType[] = [
    ...(Array.isArray(data) ? data : []),
    ...savedCards,
  ]

  return (
    <Styled.SafeContainer>
      <FlatList
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 24,
          gap: 24,
        }}
        data={mergedMethods}
        keyExtractor={(item, index) => `${item.id ?? item.title}-${index}`}
        refreshing={Boolean(loading)}
        onEndReached={() => nextPage()}
        onEndReachedThreshold={0.1}
        onRefresh={() => onPageRefresh()}
        renderItem={({ item }) => (
          <PaymentMethodsStyled.PaymentMiniCard
            shadowProps={{ style: { borderRadius: 16 } }}
          >
            <FontAwesome5
              name={item.icon_name || 'credit-card'}
              size={26}
              color={`${item.color || '#FFFFFF'}`}
            />
            <PaymentMethodsStyled.PaymentTitle>
              {item.title}
            </PaymentMethodsStyled.PaymentTitle>
            <PaymentMethodsStyled.PaymentBalance>
              {item.balance
                ? `₹${Number(item.balance).toLocaleString('en-IN')}`
                : ''}
            </PaymentMethodsStyled.PaymentBalance>
            <Styled.PaymentStatus>Connected</Styled.PaymentStatus>
          </PaymentMethodsStyled.PaymentMiniCard>
        )}
      />
      <Styled.FooterContainer
        style={{ paddingBottom: Math.max(insets.bottom, 20) }}
      >
        <Button
          enableShadow
          onPress={() => navigation.navigate('AddNewCard')}
        >
          Add New Card
        </Button>
      </Styled.FooterContainer>
    </Styled.SafeContainer>
  )
}
