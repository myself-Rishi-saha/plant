import { FlatList, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react'

import { Ionicons } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'
import { Transaction } from 'src/components/Elements/Transaction'
import { WalletStackParamList } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { buildReceiptFromTransaction } from 'src/helpers/buildReceipt'
import { getUserTransactions } from 'src/api/transactions'
import { theme } from 'src/styles/theme'
import { usePagination } from 'src/hooks/usePagination'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const AllTransactions = ({
  navigation,
}: StackScreenProps<WalletStackParamList, 'AllTransactions'>) => {
  const insets = useSafeAreaInsets()
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { data, nextPage, fetchData, offset, onPageRefresh, loading } =
    usePagination(getUserTransactions)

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

  useEffect(() => {
    fetchData()
  }, [offset])

  const filteredData = useMemo(() => {
    const list = data || []
    const q = searchQuery.trim().toLowerCase()
    if (!q) return list
    return list.filter(
      (item) =>
        (item.name || '').toLowerCase().includes(q) ||
        (item.type || '').toLowerCase().includes(q) ||
        String(item.amount).includes(q)
    )
  }, [data, searchQuery])

  return (
    <View style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}>
      {showSearch && (
        <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              backgroundColor: theme.darkColors.dark2,
              borderRadius: 16,
              paddingHorizontal: 16,
              height: 48,
              borderWidth: 1,
              borderColor: searchQuery
                ? theme.primary[500]
                : theme.darkColors.dark3,
            }}
          >
            <Ionicons
              name="search-outline"
              size={18}
              color={theme.greyscale[500]}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search transactions..."
              placeholderTextColor={theme.greyscale[500]}
              style={{ flex: 1, color: theme.other.white, fontSize: 14 }}
              autoFocus
            />
          </View>
        </View>
      )}
      <FlatList
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 24 + insets.bottom,
          gap: 24,
        }}
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        refreshing={Boolean(loading)}
        onEndReached={() => {
          nextPage()
        }}
        onEndReachedThreshold={0.1}
        onRefresh={() => onPageRefresh()}
        renderItem={({ item }) => (
          <Transaction
            id={item.id}
            user_id={item.user_id}
            amount={item.amount}
            created_at={item.created_at}
            icon={item.icon}
            name={item.name}
            type={item.type}
            onPress={() =>
              navigation.navigate('EReceipt', {
                receipt: buildReceiptFromTransaction(item),
              })
            }
          />
        )}
      />
    </View>
  )
}
