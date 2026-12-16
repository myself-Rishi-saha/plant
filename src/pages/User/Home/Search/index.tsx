import * as Crypto from 'expo-crypto'
import * as Styled from './Search.styles'

import { FlatList, Keyboard, TouchableOpacity, View } from 'react-native'
import React, {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import BottomSheet from '@gorhom/bottom-sheet'
import { StackScreenProps } from '@react-navigation/stack'
import { TouchableOpacity as TouchableOpacityGesture } from 'react-native-gesture-handler'
import { FieldValues, useForm } from 'react-hook-form'

import { getProducts } from 'src/api/products'
import { Loading } from 'src/assets/animations/Loading'
import { ClipBoards } from 'src/assets/svg/Clipboards'
import { Misc } from 'src/assets/svg/Misc'
import { Search as SearchIcon } from 'src/assets/svg/Search'
import { SquareCross } from 'src/assets/svg/SquareCross'
import { Product } from 'src/components/Elements/Product'
import { SearchInput } from 'src/components/Form/Elements/Inputs'
import { AppContext } from 'src/contexts/AppContext'
import { usePagination } from 'src/hooks/usePagination'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { theme } from 'src/styles/theme'
import { productWithRatingType } from 'src/types/product'
import { FiltersSheet } from './components/FiltersSheet'

type RecentSearchItem = {
  id: string
  text: string
}

export const Search = ({
  route,
}: StackScreenProps<HomeStackParamList, 'Search'>) => {
  const insets = useSafeAreaInsets()
  const { control, watch, handleSubmit, setValue } = useForm<FieldValues>({
    defaultValues: { searchText: '' },
  })
  const [allRecentSearches, setAllRecentSearches] = useState<
    RecentSearchItem[]
  >([])
  const { data, fetchData, nextPage, onPageRefresh } =
    usePagination(getProducts)
  const selectedFilters = route.params?.selectedFilters
  const [searchInputFocused, setSearchInputFocused] = useState(!selectedFilters)
  const [hasSearched, setHasSearched] = useState(Boolean(selectedFilters))
  const [loading, setLoading] = useState(false)
  const [isRecentSearchesFocused, setIsRecentSearchesFocused] = useState(false)
  const [filters, setFilters] = useState({
    offerType: selectedFilters?.offerType || '',
    category: selectedFilters?.category || 'All',
    sortBy: selectedFilters?.sortBy || 'Most Recent',
    rating: selectedFilters?.rating || 0,
  })
  const [priceRange, setPriceRange] = useState([0, 10000])
  const { addProductToFavorites, favoriteProducts } = useContext(AppContext)
  const sheetRef = useRef<BottomSheet>(null)

  const getAllRecentSearches = useCallback(async () => {
    const raw = await AsyncStorage.getItem('recentSearches')
    const storedRecentSearches = raw ? JSON.parse(raw) : []
    setAllRecentSearches(
      Array.isArray(storedRecentSearches) ? storedRecentSearches : []
    )
  }, [])

  const saveRecents = useCallback(
    async ({
      DontSaveToRecent,
      searchText,
    }: {
      DontSaveToRecent?: boolean
      searchText?: string
    }) => {
      const normalized = searchText?.trim()
      if (DontSaveToRecent || !normalized) return

      const raw = await AsyncStorage.getItem('recentSearches')
      let storedRecentSearches: RecentSearchItem[] = raw ? JSON.parse(raw) : []
      storedRecentSearches = storedRecentSearches.filter(
        (recentSearch) => recentSearch.text !== normalized
      )
      if (storedRecentSearches.length >= 12) {
        storedRecentSearches.pop()
      }
      storedRecentSearches.unshift({
        id: Crypto.randomUUID(),
        text: normalized,
      })
      await AsyncStorage.setItem(
        'recentSearches',
        JSON.stringify(storedRecentSearches)
      )
    },
    []
  )

  const handleSearch = useCallback(
    async ({
      submitData,
      DontSaveToRecent = false,
      otherFilters,
    }: {
      submitData: { searchText?: string }
      DontSaveToRecent?: boolean
      otherFilters?: any
    }) => {
      const searchText = submitData?.searchText?.trim() || ''
      Keyboard.dismiss()
      setSearchInputFocused(false)
      setHasSearched(true)
      setLoading(true)
      try {
        await fetchData(
          otherFilters || {
            offerType: filters.offerType,
            searchText: searchText || null,
            type: filters.category,
            priceRange,
            rating: filters.rating,
          }
        )
        await saveRecents({ DontSaveToRecent, searchText })
        setIsRecentSearchesFocused(false)
        await getAllRecentSearches()
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    },
    [fetchData, filters, priceRange, saveRecents, getAllRecentSearches]
  )

  const handleRecentSearch = async (search: RecentSearchItem) => {
    setValue('searchText', search.text)
    await handleSearch({ submitData: { searchText: search.text } })
  }

  useEffect(() => {
    getAllRecentSearches()
  }, [getAllRecentSearches])

  useLayoutEffect(() => {
    if (selectedFilters) {
      handleSearch({
        submitData: {},
        DontSaveToRecent: true,
        otherFilters: selectedFilters,
      })
      setSearchInputFocused(false)
    }
  }, [selectedFilters])

  const removeRecentSearch = async (id: string) => {
    const raw = await AsyncStorage.getItem('recentSearches')
    let storedRecentSearches: RecentSearchItem[] = raw ? JSON.parse(raw) : []
    storedRecentSearches = storedRecentSearches.filter(
      (recentSearch) => recentSearch.id !== id
    )
    await AsyncStorage.setItem(
      'recentSearches',
      JSON.stringify(storedRecentSearches)
    )
    await getAllRecentSearches()
  }

  const removeAllRecentSearches = async () => {
    await AsyncStorage.removeItem('recentSearches')
    await getAllRecentSearches()
  }

  const SearchInputValue = watch('searchText') || ''

  const toggleBottomSheet = () => {
    Keyboard.dismiss()
    sheetRef.current?.snapToIndex(0)
  }

  const handleFilterChange = (filterName: string, filterValue: any) => {
    setFilters((prev) => ({ ...prev, [filterName]: filterValue }))
  }

  const sortedData = useMemo(() => {
    const items = [...((data as productWithRatingType[]) || [])]
    switch (filters.sortBy) {
      case 'Popular':
        return items.sort(
          (a, b) => (b?.sold_amount ?? 0) - (a?.sold_amount ?? 0)
        )
      case 'Price High':
        return items.sort((a, b) => (b?.price ?? 0) - (a?.price ?? 0))
      case 'Price Low':
        return items.sort((a, b) => (a?.price ?? 0) - (b?.price ?? 0))
      case 'Most Recent':
      default:
        return items.sort(
          (a, b) =>
            new Date(b?.created_at || 0).getTime() -
            new Date(a?.created_at || 0).getTime()
        )
    }
  }, [data, filters.sortBy])

  const showResults =
    !searchInputFocused &&
    !loading &&
    hasSearched &&
    !isRecentSearchesFocused

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['top', 'left', 'right']}
    >
      <Styled.Container>
        <SearchInput
          leftIcon={<SearchIcon />}
          name="searchText"
          placeholder="Search"
          control={control}
          inputProps={{
            placeholderTextColor: theme.greyscale[600],
            onSubmitEditing: handleSubmit((submitData) => {
              if (!submitData?.searchText?.trim()) return
              handleSearch({ submitData })
            }),
            autoFocus: selectedFilters ? false : true,
            returnKeyType: 'search',
            onFocus: () => {
              setSearchInputFocused(true)
              setIsRecentSearchesFocused(false)
            },
            onBlur: () => setSearchInputFocused(false),
          }}
          rightIcon={
            <TouchableOpacity
              onPress={toggleBottomSheet}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Misc />
            </TouchableOpacity>
          }
        />

        {showResults ? (
          <Styled.ResultsContainer>
            <Styled.ResultsHeader>
              <Styled.SearchText numberOfLines={1}>
                Results{' '}
                {SearchInputValue.trim().length > 0 && (
                  <>
                    for &ldquo;
                    <Styled.GreenText>
                      {SearchInputValue.trim().length > 14
                        ? `${SearchInputValue.trim().slice(0, 14)}...`
                        : SearchInputValue.trim()}
                    </Styled.GreenText>
                    &rdquo;
                  </>
                )}
              </Styled.SearchText>
              <Styled.FoundCountText>
                {sortedData.length.toLocaleString('en-IN')} found
              </Styled.FoundCountText>
            </Styled.ResultsHeader>

            {sortedData.length === 0 ? (
              <Styled.NothingFoundContainer>
                <ClipBoards />
                <Styled.NothingFoundInfo>
                  <Styled.NothingFoundTitle>Not Found</Styled.NothingFoundTitle>
                  <Styled.NothingFoundDesc>
                    Sorry, the keyword you entered cannot be found, please check
                    again or search with another keyword.
                  </Styled.NothingFoundDesc>
                </Styled.NothingFoundInfo>
              </Styled.NothingFoundContainer>
            ) : (
              <FlatList
                data={sortedData}
                refreshing={Boolean(loading)}
                onRefresh={() => {
                  onPageRefresh()
                  handleSearch({
                    submitData: { searchText: SearchInputValue },
                    DontSaveToRecent: true,
                    otherFilters:
                      !SearchInputValue.trim() && selectedFilters
                        ? selectedFilters
                        : undefined,
                  })
                }}
                onEndReached={() => nextPage()}
                onEndReachedThreshold={0.1}
                numColumns={2}
                keyExtractor={(item) => String(item.id)}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  gap: 16,
                  marginBottom: 20,
                }}
                contentContainerStyle={{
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
              />
            )}
          </Styled.ResultsContainer>
        ) : loading ? (
          <Styled.LoadingContainer>
            <Loading style={{ width: 200 }} />
          </Styled.LoadingContainer>
        ) : (
          <Styled.RecentContainer>
            <Styled.RecentHeader>
              <Styled.RecentTitle>Recent</Styled.RecentTitle>
              <TouchableOpacity
                onPress={removeAllRecentSearches}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Styled.ClearAllText>Clear All</Styled.ClearAllText>
              </TouchableOpacity>
            </Styled.RecentHeader>
            <Styled.Line />
            <FlatList
              data={allRecentSearches}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingBottom: 24 + insets.bottom,
              }}
              onScroll={() => {
                setIsRecentSearchesFocused(true)
              }}
              renderItem={({ item }) => (
                <View>
                  <TouchableOpacityGesture
                    onPress={() => handleRecentSearch(item)}
                  >
                    <Styled.RecentSearch>
                      <Styled.RecentSearchText numberOfLines={1}>
                        {item.text}
                      </Styled.RecentSearchText>
                      <TouchableOpacityGesture
                        onPress={() => removeRecentSearch(item.id)}
                      >
                        <SquareCross />
                      </TouchableOpacityGesture>
                    </Styled.RecentSearch>
                  </TouchableOpacityGesture>
                </View>
              )}
            />
          </Styled.RecentContainer>
        )}

        <FiltersSheet
          handleFilterChange={handleFilterChange}
          filters={filters}
          priceRange={priceRange}
          handlePriceRange={setPriceRange}
          sheetRef={sheetRef}
          handleReset={() => {
            setFilters({
              category: 'All',
              rating: 0,
              sortBy: 'Most Recent',
              offerType: '',
            })
            setPriceRange([0, 10000])
          }}
          handleSearch={() => {
            const currentText = watch('searchText') || ''
            handleSearch({
              submitData: { searchText: currentText },
              DontSaveToRecent: !currentText.trim(),
            })
            sheetRef.current?.close()
          }}
        />
      </Styled.Container>
    </SafeAreaView>
  )
}
