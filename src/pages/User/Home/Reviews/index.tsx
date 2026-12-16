import * as Styled from './Reviews.styles'

import React, { useContext, useEffect, useState } from 'react'
import { FlatList, ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StackScreenProps } from '@react-navigation/stack'

import { getReviews } from 'src/api/reviews'
import { RatingStar } from 'src/assets/svg/RatingStar'
import { Review } from 'src/components/Elements/Review'
import { Chip } from 'src/components/Form/Elements/Chip'
import { allRatings } from 'src/constants/ratings'
import { AppContext } from 'src/contexts/AppContext'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { RatingChipContent } from 'src/pages/User/Home/Search/components/FiltersSheet/Filters.styles'
import { theme } from 'src/styles/theme'
import { reviewWithUserType } from 'src/types/review'

export const Reviews = ({
  route,
}: StackScreenProps<HomeStackParamList, 'Reviews'>) => {
  const insets = useSafeAreaInsets()
  const [ratingFilter, setRatingFilter] = useState(0)
  const [reviews, setReviews] = useState<reviewWithUserType[]>([])
  const [loading, setLoading] = useState(false)

  const { setModalErrorText } = useContext(AppContext)
  const { productId, reviewsAmount } = route.params

  useEffect(() => {
    if (!reviewsAmount) return
    const getAllReviews = async () => {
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
    }
    getAllReviews()
  }, [ratingFilter, productId, reviewsAmount])

  return (
    <Styled.Container>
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
        data={reviewsAmount ? reviews : []}
        keyExtractor={(item, index) => String(item?.id ?? index)}
        showsVerticalScrollIndicator={false}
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
                {reviewsAmount
                  ? 'No Reviews for This Rating'
                  : 'No Reviews Yet'}
              </Styled.NothingFoundText>
              <Styled.NothingFoundSubText>
                {reviewsAmount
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
