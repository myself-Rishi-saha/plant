import * as Styled from './Order.styles'

import { StyleProp, ViewStyle } from 'react-native'

import { OrdersStackParamList } from 'src/navigators/OrdersNavigator/OrdersNavigator.types'
import React from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { productType } from 'src/types/product'

interface Props {
  productInfo: productType
  quantity: number
  isCompleted?: boolean
  showStatus?: boolean
  reviewed?: boolean
  onLeaveReview?: () => void
  style?: StyleProp<ViewStyle>
  navigation?: StackNavigationProp<OrdersStackParamList, 'MyOrders'>
}

export const Order = ({
  productInfo,
  quantity,
  isCompleted = false,
  showStatus = false,
  reviewed = false,
  onLeaveReview,
  style,
  navigation,
}: Props) => {
  return (
    <Styled.Container style={style}>
      <Styled.OrderImage
        resizeMode="contain"
        source={{ uri: productInfo.image?.[0] || '' }}
      />
      <Styled.OrderInfo>
        <Styled.OrderProductName numberOfLines={1}>
          {productInfo.name}
        </Styled.OrderProductName>
        <Styled.OrderQuantity>Qty = {quantity}</Styled.OrderQuantity>
        {(navigation || showStatus) && (
          <Styled.OrderStatus>
            {isCompleted ? 'Completed' : 'In Delivery'}
          </Styled.OrderStatus>
        )}
        <Styled.OrderInfoBottom>
          <Styled.OrderPrice>
            ₹{productInfo?.price?.toLocaleString('en-IN')}
          </Styled.OrderPrice>
          {navigation && (
            <Styled.TrackOrderButton
              variant={reviewed ? 'secondary' : 'primary'}
              onPress={() => {
                if (isCompleted) {
                  onLeaveReview?.()
                  return
                }
                navigation.navigate('TrackOrder', {
                  product: productInfo,
                  quantity,
                })
              }}
              textProps={{ style: { fontSize: 13 } }}
            >
              {isCompleted
                ? reviewed
                  ? 'Reviewed'
                  : 'Leave a Review'
                : 'Track Order'}
            </Styled.TrackOrderButton>
          )}
        </Styled.OrderInfoBottom>
      </Styled.OrderInfo>
    </Styled.Container>
  )
}
