import * as Styled from './Wishlist.styles'

import React, { useContext, useLayoutEffect, useMemo, useState } from 'react'
import { FlatList, TouchableOpacity } from 'react-native'
import { FieldValues, useForm } from 'react-hook-form'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'

import { AppContext } from 'src/contexts/AppContext'
import { Chip } from 'src/components/Form/Elements/Chip'
import { Product } from 'src/components/Elements/Product'
import { Search } from 'src/assets/svg/Search'
import { SearchInput } from 'src/components/Form/Elements/Inputs'
import { allFilters } from 'src/constants/filters'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { theme } from 'src/styles/theme'
import { productWithRatingType } from 'src/types/product'

export const Wishlist = ({
  navigation,
}: StackScreenProps<HomeStackParamList, 'Wishlist'>) => {
  const insets = useSafeAreaInsets()
  const { control, watch, setValue } = useForm<FieldValues>({
    defaultValues: { search: '' },
  })
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [showSearchBar, setShowSearchBar] = useState(false)
  const { favoriteProducts, addProductToFavorites } = useContext(AppContext)

  const searchValue = watch('search') || ''

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            setShowSearchBar((prev) => {
              if (prev) setValue('search', '')
              return !prev
            })
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ paddingRight: 20 }}
        >
          <Ionicons
            name={showSearchBar ? 'close-outline' : 'search-outline'}
            size={24}
            color={theme.other.white}
          />
        </TouchableOpacity>
      ),
    })
  }, [navigation, showSearchBar, setValue])

  const wishlistProducts = useMemo(() => {
    const items = Array.from(favoriteProducts.values()) as productWithRatingType[]
    const normalizedQuery = searchValue.trim().toLowerCase()

    return items.filter((item) => {
      const matchesCategory =
        selectedFilter === 'All' ||
        item?.type?.toLowerCase() === selectedFilter.toLowerCase()
      const matchesSearch =
        !showSearchBar ||
        !normalizedQuery ||
        item?.name?.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesSearch
    })
  }, [favoriteProducts, selectedFilter, showSearchBar, searchValue])

  return (
    <Styled.Container>
      {showSearchBar && (
        <Styled.SearchWrapper>
          <SearchInput
            leftIcon={<Search />}
            name="search"
            placeholder="Search wishlist"
            inputProps={{
              placeholderTextColor: theme.greyscale[600],
              autoFocus: true,
            }}
            control={control}
          />
        </Styled.SearchWrapper>
      )}

      <Styled.ChipsWrapper>
        <FlatList
          data={allFilters}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{
            gap: 10,
            alignItems: 'center',
            paddingHorizontal: 24,
          }}
          renderItem={({ item }) => (
            <Chip
              onPress={() => setSelectedFilter(item.filter)}
              selected={selectedFilter === item.filter}
              text={item.filter}
            />
          )}
        />
      </Styled.ChipsWrapper>

      <FlatList
        data={wishlistProducts}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 20,
        }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 4,
          paddingBottom: 24 + insets.bottom,
          flexGrow: 1,
        }}
        renderItem={({ item }) => (
          <Product
            product={item}
            liked={!!favoriteProducts.get(item.id)}
            handleAddToFavorites={addProductToFavorites}
          />
        )}
        ListEmptyComponent={
          <Styled.EmptyContainer>
            <Styled.EmptyTitle>Your Wishlist is Empty</Styled.EmptyTitle>
            <Styled.EmptyDesc>
              {selectedFilter !== 'All' || (showSearchBar && searchValue.trim())
                ? 'No saved plants match your current filter.'
                : 'Tap the heart icon on any plant to save it here.'}
            </Styled.EmptyDesc>
          </Styled.EmptyContainer>
        }
      />
    </Styled.Container>
  )
}
