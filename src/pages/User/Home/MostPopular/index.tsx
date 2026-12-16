import * as Styled from './MostPopular.styles'

import React, { useCallback, useContext, useEffect, useState } from 'react'
import { FlatList, RefreshControl } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StackScreenProps } from '@react-navigation/stack'

import { AppContext } from 'src/contexts/AppContext'
import { Chip } from 'src/components/Form/Elements/Chip'
import { Product } from 'src/components/Elements/Product'
import { allFilters } from 'src/constants/filters'
import { getProducts } from 'src/api/products'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { theme } from 'src/styles/theme'
import { productWithRatingType } from 'src/types/product'

/**
 * Displays the Most Popular normal-offer plants with horizontal category chips
 * and a 2-column product grid matching Figma 27_Dark_most popular.
 */
export const MostPopular = ({}: StackScreenProps<
  HomeStackParamList,
  'MostPopular'
>) => {
  const insets = useSafeAreaInsets()
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [products, setProducts] = useState<productWithRatingType[]>([])
  const [loading, setLoading] = useState(false)
  const { addProductToFavorites, favoriteProducts, setModalErrorText } =
    useContext(AppContext)

  const fetchPopularProducts = useCallback(
    async (category: string) => {
      setLoading(true)
      const { data, error } = await getProducts({
        type: category,
        offerType: 'normal',
      })
      if (error) {
        setModalErrorText(
          `There was an error receiving popular products. Error code: ${error.code}`
        )
      } else {
        setProducts((data as productWithRatingType[]) || [])
      }
      setLoading(false)
    },
    [setModalErrorText]
  )

  useEffect(() => {
    fetchPopularProducts(selectedFilter)
  }, [selectedFilter, fetchPopularProducts])

  return (
    <Styled.Container>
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
        data={products}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            progressBackgroundColor={theme.other.white}
            colors={[theme.primary[500]]}
            refreshing={Boolean(loading)}
            onRefresh={() => fetchPopularProducts(selectedFilter)}
          />
        }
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
          !loading ? (
            <Styled.EmptyContainer>
              <Styled.EmptyTitle>No Plants Found</Styled.EmptyTitle>
              <Styled.EmptyDesc>
                No popular plants match the selected category right now.
              </Styled.EmptyDesc>
            </Styled.EmptyContainer>
          ) : null
        }
      />
    </Styled.Container>
  )
}
