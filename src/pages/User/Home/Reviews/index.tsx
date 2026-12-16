import * as Styled from './Reviews.styles'

import React, {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'
import {
  FlatList,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
} from 'react-native'
import { FieldValues, useForm } from 'react-hook-form'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'

import { getReviews } from 'src/api/reviews'
import { RatingStar } from 'src/assets/svg/RatingStar'
import { Search } from 'src/assets/svg/Search'
import { Review } from 'src/components/Elements/Review'
import { Chip } from 'src/components/Form/Elements/Chip'
import { SearchInput } from 'src/components/Form/Elements/Inputs'
import { allRatings } from 'src/constants/ratings'
import { AppContext } from 'src/contexts/AppContext'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { RatingChipContent } from 'src/pages/User/Home/Search/components/FiltersSheet/Filters.styles'
import { theme } from 'src/styles/theme'
import { reviewWithUserType } from 'src/types/review'

export const Reviews = ({
  route,
  navigation,
}: StackScreenProps<HomeStackParamList, 'Reviews'>) => {
  const insets = useSafeAreaInsets()
  const { control, watch, setValue } = useForm<FieldValues>({
    defaultValues: { search: '' },
  })
  const [ratingFilter, setRatingFilter] = useState(0)
  const [reviews, setReviews] = useState<reviewWithUserType[]>([])
  const [loading, setLoading] = useState(false)
  const [showSearchBar, setShowSearchBar] = useState(false)

  const { setModalErrorText } = useContext(AppContext)
  const { productId, reviewsAmount } = route.params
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

  const fetchAllReviews = useCallback(async () => {
    if (!reviewsAmount) return
    setLoading(true)
    const { data, error } = await getReviews({
      productId,
      filterByRating: ratingFilter,
    })

    if (data) setReviews(data as reviewWithUserType[])
    if (error)
      setModalErrorText(
        `An error occurred while trying to get product reviews. error code: ${error.code}`
      )
    setLoading(false)
  }, [ratingFilter, productId, reviewsAmount, setModalErrorText])

  useEffect(() => {
    fetchAllReviews()
  }, [fetchAllReviews])

  const filteredReviews = useMemo(() => {
    const source = reviewsAmount ? reviews : []
    const normalizedQuery = searchValue.trim().toLowerCase()
    if (!showSearchBar || !normalizedQuery) return source

    return source.filter(
      (item) =>
        item?.description?.toLowerCase().includes(normalizedQuery) ||
        item?.userInfo?.nickname?.toLowerCase().includes(normalizedQuery)
    )
  }, [reviews, reviewsAmount, showSearchBar, searchValue])

  return (
    <Styled.Container>
      {showSearchBar && (
        <Styled.SearchWrapper>
          <SearchInput
            leftIcon={<Search />}
            name="search"
            placeholder="Search reviews"
            inputProps={{
              placeholderTextColor: theme.greyscale[600],
              autoFocus: true,
            }}
            control={control}
          />
        </Styled.SearchWrapper>
      )}

      <ScrollView
        style={{ flexGrow: 0 }}
        contentContainerStyle={{
          display: 'flex',
          gap: 10,
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 24,
          paddingTop: 12,
          paddingBottom: 16,
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {allRatings?.map((filterValue, index) => {
          const isSelected = ratingFilter === filterValue
          return (
            <Chip
              key={index}
              onPress={() => setRatingFilter(filterValue)}
              selected={isSelected}
              text={
                <RatingChipContent>
                  <RatingStar
                    fill={isSelected ? theme.other.white : theme.primary[500]}
                    width={13.34}
                    height={12.67}
                    halfStar={false}
                  />
                  <Styled.RatingText selected={isSelected}>
                    {filterValue === 0 ? 'All' : filterValue}
                  </Styled.RatingText>
                </RatingChipContent>
              }
            />
          )
        })}
      </ScrollView>

      <FlatList
        data={filteredReviews}
        keyExtractor={(item, index) => String(item?.id ?? index)}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            progressBackgroundColor={theme.other.white}
            colors={[theme.primary[500]]}
            refreshing={Boolean(loading)}
            onRefresh={fetchAllReviews}
          />
        }
        contentContainerStyle={{
          gap: 24,
          paddingTop: 8,
          paddingBottom: 24 + insets.bottom,
          flexGrow: 1,
        }}
        renderItem={({ item }: { item: reviewWithUserType }) => (
          <Review
            userInfo={item.userInfo}
            createdDate={item.created_at}
            description={item.description}
            rating={item.rating}
          />
        )}
        ListEmptyComponent={
          !loading ? (
            <Styled.NothingFoundContainer>
              <Styled.NothingFoundText>
                {showSearchBar && searchValue.trim()
                  ? 'No Matching Reviews'
                  : reviewsAmount
                  ? 'No Reviews for This Rating'
                  : 'No Reviews Yet'}
              </Styled.NothingFoundText>
              <Styled.NothingFoundSubText>
                {showSearchBar && searchValue.trim()
                  ? 'Try a different search keyword or rating filter.'
                  : reviewsAmount
                  ? 'Try selecting a different star rating filter.'
                  : 'There are no reviews about this product yet.'}
              </Styled.NothingFoundSubText>
            </Styled.NothingFoundContainer>
          ) : null
        }
      />
    </Styled.Container>
  )
}
