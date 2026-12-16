import * as Styled from './Filters.styles'

import React, { useCallback, useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { RatingStar } from 'src/assets/svg/RatingStar'
import { Button } from 'src/components/Elements/Button'
import { Chip } from 'src/components/Form/Elements/Chip'
import { allFilters } from 'src/constants/filters'
import { allRatings } from 'src/constants/ratings'
import { sortByTypes } from 'src/constants/sortByTypes'
import { theme } from 'src/styles/theme'

const HISTOGRAM_HEIGHTS = [
  10, 14, 18, 26, 22, 34, 42, 36, 48, 56, 44, 52, 60, 48, 38, 46, 32, 26, 30,
  22, 16, 14, 10, 8,
]

interface Props {
  sheetRef: React.Ref<BottomSheetMethods>
  handleFilterChange: (filterName: string, filterValue: any) => void
  filters: {
    [filter: string]: any
  }
  handleSearch: () => void
  handleReset: () => void
  priceRange: number[]
  handlePriceRange: (value: number[]) => void
}

export const FiltersSheet = ({
  sheetRef,
  handleFilterChange,
  filters,
  handleSearch,
  priceRange,
  handlePriceRange,
  handleReset,
}: Props) => {
  const insets = useSafeAreaInsets()
  const [resetTick, setResetTick] = useState(0)

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.7}
      />
    ),
    []
  )

  return (
    <BottomSheet
      enablePanDownToClose
      activeOffsetY={[-12, 12]}
      failOffsetX={[-12, 12]}
      ref={sheetRef}
      index={-1}
      snapPoints={['88%']}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{
        backgroundColor: theme.darkColors.dark3,
        width: 38,
        height: 3,
      }}
      containerStyle={{
        zIndex: 10,
      }}
      backgroundStyle={{
        backgroundColor: theme.darkColors.dark2,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.0,
        elevation: 24,
      }}
    >
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 16) + 12,
        }}
      >
        <Styled.FilterContainer>
          <Styled.FiltersTitle>Sort & Filter</Styled.FiltersTitle>
          <Styled.FilterTitle>Categories</Styled.FilterTitle>
          <ScrollView
            nestedScrollEnabled
            contentContainerStyle={{
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              flexDirection: 'row',
              paddingHorizontal: 24,
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {allFilters?.map((filter) => (
              <Chip
                key={filter.id}
                onPress={() => handleFilterChange('category', filter.filter)}
                selected={filters['category'] === filter.filter}
                text={filter.filter}
              />
            ))}
          </ScrollView>

          <Styled.FilterTitle>Price Range</Styled.FilterTitle>
          <Styled.PriceRangeContainer>
            <Styled.HistogramContainer>
              {HISTOGRAM_HEIGHTS.map((barHeight, index) => {
                const binPrice =
                  (index / (HISTOGRAM_HEIGHTS.length - 1)) * 10000
                const isActive =
                  binPrice >= priceRange[0] && binPrice <= priceRange[1]
                return (
                  <Styled.HistogramBar
                    key={index}
                    barHeight={barHeight}
                    active={isActive}
                  />
                )
              })}
            </Styled.HistogramContainer>
            <Styled.StyledSlider
              key={`slider-${resetTick}`}
              containerStyle={{ marginHorizontal: 24, marginBottom: 16 }}
              maximumTrackTintColor={theme.darkColors.dark3}
              maximumValue={10000}
              minimumTrackTintColor={theme.primary[500]}
              minimumValue={0}
              value={priceRange}
              thumbStyle={{
                backgroundColor: theme.other.white,
                borderWidth: 4,
                width: 20,
                height: 20,
                borderRadius: 10,
                borderColor: theme.primary[500],
              }}
              trackStyle={{ height: 5, borderRadius: 3 }}
              step={100}
              onValueChange={(filterValue) =>
                handlePriceRange(filterValue as number[])
              }
              thumbTintColor={theme.other.white}
              renderBelowThumbComponent={(_index, value) => (
                <Styled.PriceRangeDesc>
                  ₹{Number(value).toLocaleString('en-IN')}
                </Styled.PriceRangeDesc>
              )}
            />
          </Styled.PriceRangeContainer>

          <Styled.FilterTitle>Sort by</Styled.FilterTitle>
          <ScrollView
            nestedScrollEnabled
            contentContainerStyle={{
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              flexDirection: 'row',
              paddingHorizontal: 24,
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {sortByTypes?.map((filterValue, index) => (
              <Chip
                key={index}
                onPress={() => handleFilterChange('sortBy', filterValue)}
                selected={filters['sortBy'] === filterValue}
                text={filterValue}
              />
            ))}
          </ScrollView>

          <Styled.FilterTitle>Rating</Styled.FilterTitle>
          <ScrollView
            nestedScrollEnabled
            contentContainerStyle={{
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              flexDirection: 'row',
              paddingHorizontal: 24,
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {allRatings?.map((filterValue, index) => {
              const isSelected = filters['rating'] === filterValue
              return (
                <Chip
                  key={index}
                  onPress={() => handleFilterChange('rating', filterValue)}
                  selected={isSelected}
                  text={
                    <Styled.RatingChipContent>
                      <RatingStar
                        fill={isSelected ? theme.other.white : theme.primary[500]}
                        width={13.34}
                        height={12.67}
                        halfStar={false}
                      />
                      <Styled.RatingText selected={isSelected}>
                        {filterValue === 0 ? 'All' : filterValue}
                      </Styled.RatingText>
                    </Styled.RatingChipContent>
                  }
                />
              )
            })}
          </ScrollView>

          <Styled.SubmitContainer>
            <Styled.ButtonSlot>
              <Button
                variant="secondary"
                onPress={() => {
                  handleReset()
                  setResetTick((prev) => prev + 1)
                }}
              >
                Reset
              </Button>
            </Styled.ButtonSlot>
            <Styled.ButtonSlot>
              <Button onPress={handleSearch}>Apply</Button>
            </Styled.ButtonSlot>
          </Styled.SubmitContainer>
        </Styled.FilterContainer>
      </BottomSheetScrollView>
    </BottomSheet>
  )
}
