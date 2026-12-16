import * as PaymentMethodsStyled from 'src/pages/User/Cart/PaymentMethods/PaymentMethods.styles'
import * as Styled from './Payments.styles'

import React, { useEffect } from 'react'

import { FlatList } from 'react-native'
import { FontAwesome5 } from '@expo/vector-icons'
import { getPaymentMethods } from 'src/api/paymentMethods'
import { usePagination } from 'src/hooks/usePagination'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const Payments = () => {
  const insets = useSafeAreaInsets()
  const { data, fetchData, loading, nextPage, onPageRefresh } =
    usePagination(getPaymentMethods)

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <FlatList
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 24 + insets.bottom,
        gap: 30,
      }}
      data={data}
      refreshing={Boolean(loading)}
      onEndReached={() => nextPage()}
      onEndReachedThreshold={0.1}
      onRefresh={() => onPageRefresh()}
      renderItem={({ item }) => (
        <PaymentMethodsStyled.PaymentMiniCard
          shadowProps={{ style: { borderRadius: 16 } }}
        >
          <FontAwesome5
            name={item.icon_name}
            size={26}
            color={`${item.color}`}
          />
          <PaymentMethodsStyled.PaymentTitle>
            {item.title}
          </PaymentMethodsStyled.PaymentTitle>
          <PaymentMethodsStyled.PaymentBalance>
            {item.balance ? `₹${Number(item.balance).toLocaleString('en-IN')}` : ``}
          </PaymentMethodsStyled.PaymentBalance>
          <Styled.PaymentStatus>Connected</Styled.PaymentStatus>
        </PaymentMethodsStyled.PaymentMiniCard>
      )}
    />
  )
}
