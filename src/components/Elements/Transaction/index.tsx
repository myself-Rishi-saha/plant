import * as Styled from './Transaction.styles'

import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { TransactionType } from 'src/types/transactions'
import { theme } from 'src/styles/theme'

interface Props extends TransactionType {
  onPress?: () => void
}

export const formatTransactionDate = (createdAt?: string | null) => {
  if (!createdAt) return ''
  const d = new Date(createdAt)
  const datePart = d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
  const timePart = d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return `${datePart} | ${timePart}`
}

export const Transaction = ({
  id,
  created_at,
  icon,
  amount,
  name,
  type,
  onPress,
}: Props) => {
  return (
    <Styled.Container activeOpacity={0.75} onPress={onPress} disabled={!onPress}>
      <Styled.TransactionIcon type={type}>
        <MaterialCommunityIcons
          name={(icon as any) || (type === 'Top Ups' ? 'wallet' : 'sprout')}
          size={28}
          color="white"
        />
      </Styled.TransactionIcon>
      <Styled.TransactionInfo>
        <Styled.TransactionInfoTop>
          <Styled.TransactionName numberOfLines={1}>
            {name === 'Order' ? `Order #${id}` : name}
          </Styled.TransactionName>
          <Styled.TransactionPrice>
            ₹{amount?.toLocaleString('en-IN')}
          </Styled.TransactionPrice>
        </Styled.TransactionInfoTop>
        <Styled.TransactionInfoBottom>
          <Styled.TransactionDate>
            {formatTransactionDate(created_at)}
          </Styled.TransactionDate>
          <Styled.TransactionType>{type}</Styled.TransactionType>
          {type === 'Top Ups' ? (
            <MaterialCommunityIcons
              name="arrow-down-circle"
              size={20}
              color={theme.primary[500]}
            />
          ) : (
            <MaterialCommunityIcons
              name="arrow-up-circle"
              size={20}
              color={theme.status.error}
            />
          )}
        </Styled.TransactionInfoBottom>
      </Styled.TransactionInfo>
    </Styled.Container>
  )
}
