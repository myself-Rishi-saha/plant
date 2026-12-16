import * as Styled from './Orders.styles'

import React, { useEffect, useRef, useState } from 'react'

import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { ClipBoards } from 'src/assets/svg/Clipboards'
import { FlatList } from 'react-native'
import { LeaveReviewSheet } from './components/LeaveReviewSheet'
import { Order } from 'src/components/Elements/Order'
import { OrderType } from 'src/types/order'
import { OrdersStackParamList } from 'src/navigators/OrdersNavigator/OrdersNavigator.types'
import { StackScreenProps } from '@react-navigation/stack'
import { getOrders } from 'src/api/orders'
import { usePagination } from 'src/hooks/usePagination'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const Orders = ({
  navigation,
}: StackScreenProps<OrdersStackParamList, 'MyOrders'>) => {
  const insets = useSafeAreaInsets()
  const reviewSheetRef = useRef<BottomSheetModalMethods>(null)
  const [selectedTab, setSelectedTab] = useState<'Active' | 'Completed'>(
    'Active'
  )
  const [selectedOrderForReview, setSelectedOrderForReview] =
    useState<OrderType | null>(null)
  const [reviewedOrderIds, setReviewedOrderIds] = useState<number[]>([])

  const { data, nextPage, offset, onPageRefresh, loading, fetchData } =
    usePagination(getOrders)

  useEffect(() => {
    fetchData({ type: selectedTab })
  }, [selectedTab, offset])

  const handleTabChange = (tab: 'Active' | 'Completed') => {
    if (tab === selectedTab) return
    onPageRefresh()
    setSelectedTab(tab)
  }

  const handleOpenReview = (order: OrderType) => {
    setSelectedOrderForReview(order)
    reviewSheetRef.current?.present()
  }

  const handleCloseReview = () => {
    reviewSheetRef.current?.close()
    setSelectedOrderForReview(null)
  }

  const handleReviewSubmitted = (orderId: number) => {
    setReviewedOrderIds((prev) =>
      prev.includes(orderId) ? prev : [...prev, orderId]
    )
  }

  const ordersList = data || []

  return (
    <>
      <Styled.TopNavContainer>
        <Styled.TopNavItem
          selected={selectedTab === 'Active'}
          onPress={() => handleTabChange('Active')}
        >
          <Styled.TopNavText selected={selectedTab === 'Active'}>
            Active
          </Styled.TopNavText>
        </Styled.TopNavItem>
        <Styled.TopNavItem
          selected={selectedTab === 'Completed'}
          onPress={() => handleTabChange('Completed')}
        >
          <Styled.TopNavText selected={selectedTab === 'Completed'}>
            Completed
          </Styled.TopNavText>
        </Styled.TopNavItem>
      </Styled.TopNavContainer>
      {ordersList.length <= 0 && !loading ? (
        <Styled.NoOrdersContainer>
          <ClipBoards />
          <Styled.NoOrdersInfo>
            <Styled.NoOrdersTitle>
              You don't have an order yet
            </Styled.NoOrdersTitle>
            <Styled.NoOrdersDesc>
              You don't have any {selectedTab.toLowerCase()} orders at this time
            </Styled.NoOrdersDesc>
          </Styled.NoOrdersInfo>
        </Styled.NoOrdersContainer>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: 24,
            gap: 20,
            paddingTop: 20,
            paddingBottom: 24 + insets.bottom,
          }}
          refreshing={Boolean(loading)}
          onRefresh={() => {
            onPageRefresh()
            fetchData({ type: selectedTab })
          }}
          onEndReached={() => nextPage()}
          onEndReachedThreshold={0.1}
          keyExtractor={(item, index) => String(item.id ?? index)}
          data={ordersList}
          renderItem={({ item }) => (
            <Order
              productInfo={item.product}
              quantity={item.quantity}
              isCompleted={selectedTab === 'Completed'}
              reviewed={reviewedOrderIds.includes(item.id)}
              onLeaveReview={() => handleOpenReview(item)}
              navigation={navigation}
            />
          )}
        />
      )}
      <LeaveReviewSheet
        sheetRef={reviewSheetRef}
        selectedOrder={selectedOrderForReview}
        onClose={handleCloseReview}
        onReviewSubmitted={handleReviewSubmitted}
      />
    </>
  )
}
