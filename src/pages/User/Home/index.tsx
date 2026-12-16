import * as Styled from './Home.styles'

import {
  FlatList,
  RefreshControl,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native'
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { storageSupabaseURL } from 'src/utils/supabase'

import { AppContext } from 'src/contexts/AppContext'
import { Bell } from 'src/assets/svg/Bell'
import { Chip } from 'src/components/Form/Elements/Chip'
import { FontAwesome } from '@expo/vector-icons'
import { Heart } from 'src/assets/svg/Heart'
import { HomeStackParamList } from 'src/navigators/HomeNavigator/HomeNavigator.types'
import { Misc } from 'src/assets/svg/Misc'
import { Product } from 'src/components/Elements/Product'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Search } from 'src/assets/svg/Search'
import { SearchInput } from 'src/components/Form/Elements/Inputs'
import { StackScreenProps } from '@react-navigation/stack'
import { allFilters } from 'src/constants/filters'
import { getProducts } from 'src/api/products'
import { productWithRatingType } from 'src/types/product'
import { theme } from 'src/styles/theme'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { useForm } from 'react-hook-form'

export const Home = ({
  navigation,
}: StackScreenProps<HomeStackParamList, 'Home'>) => {
  const { control } = useForm()
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [specialOffers, setSpecialOffers] = useState<productWithRatingType[]>([])
  const [products, setProducts] = useState<productWithRatingType[]>([])
  const [loading, setLoading] = useState(false)
  const bottomTabBarHeight = useBottomTabBarHeight()
  const {
    user,
    setModalErrorText,
    addProductToFavorites,
    favoriteProducts,
  } = useContext(AppContext)

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter)
  }

  const getSpecialOfferProducts = useCallback(async () => {
    const { data, error } = await getProducts({ offerType: 'specialOffer' })
    if (error) {
      setModalErrorText(
        `there was an error recieving all products. error code:${error.code}`
      )
      return
    }
    setSpecialOffers((data as productWithRatingType[]) || [])
  }, [setModalErrorText])

  const getNormalProducts = useCallback(
    async (category: string) => {
      const { data, error } = await getProducts({
        offerType: 'normal',
        type: category,
      })
      if (error) {
        setModalErrorText(
          `there was an error recieving all products. error code:${error.code}`
        )
        return
      }
      setProducts((data as productWithRatingType[]) || [])
    },
    [setModalErrorText]
  )

  useEffect(() => {
    getNormalProducts(selectedFilter)
  }, [selectedFilter, getNormalProducts])

  useEffect(() => {
    const loadSpecialOffers = async () => {
      setLoading(true)
      await getSpecialOfferProducts()
      setLoading(false)
    }
    loadSpecialOffers()
  }, [getSpecialOfferProducts])

  const handleRefresh = async () => {
    setLoading(true)
    await Promise.all([
      getSpecialOfferProducts(),
      getNormalProducts(selectedFilter),
    ])
    setLoading(false)
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['top']}
    >
      <Styled.Container>
        <FlatList
          data={[]}
          keyExtractor={() => 'home-root'}
          renderItem={null}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              progressBackgroundColor={theme.other.white}
              colors={[theme.primary[500]]}
              refreshing={Boolean(loading)}
              onRefresh={handleRefresh}
              progressViewOffset={60}
            />
          }
          contentContainerStyle={{
            paddingBottom: bottomTabBarHeight + 24,
          }}
          ListHeaderComponent={() => (
            <>
              <Styled.HomeHeader>
                {user?.user_metadata?.avatar ? (
                  <Styled.ProfilePicture
                    source={{
                      uri: `${storageSupabaseURL}${
                        user?.user_metadata?.avatar
                      }?time=${new Date().getTime()}`,
                    }}
                  />
                ) : (
                  <FontAwesome
                    name="user-circle"
                    size={48}
                    color={theme.greyscale[600]}
                  />
                )}
                <TouchableOpacity activeOpacity={0.8} style={{ flex: 1 }}>
                  <Styled.UserInfo>
                    <Styled.WelcomeText>Good Morning 👋</Styled.WelcomeText>
                    <Styled.Username numberOfLines={1} ellipsizeMode="tail">
                      {user?.user_metadata?.full_name || 'Planton Lover'}
                    </Styled.Username>
                  </Styled.UserInfo>
                </TouchableOpacity>
                <Styled.HeaderActionsRow>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Notifications')}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Bell />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Wishlist')}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Heart />
                  </TouchableOpacity>
                </Styled.HeaderActionsRow>
              </Styled.HomeHeader>
              <TouchableWithoutFeedback
                onPress={() => {
                  navigation.navigate('Search', {})
                }}
              >
                <Styled.SearchContainer>
                  <SearchInput
                    leftIcon={<Search />}
                    name="search"
                    placeholder="Search"
                    control={control}
                    inputProps={{
                      placeholderTextColor: theme.greyscale[600],
                      onPressIn: () => {
                        navigation.navigate('Search', {})
                      },
                      editable: false,
                      focusable: false,
                    }}
                    rightIcon={
                      <TouchableOpacity
                        onPress={() => navigation.navigate('Search', {})}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Misc />
                      </TouchableOpacity>
                    }
                  />
                </Styled.SearchContainer>
              </TouchableWithoutFeedback>
            </>
          )}
          stickyHeaderIndices={[0]}
          ListEmptyComponent={() => (
            <>
              <Styled.SpecialOffersContainer>
                <Styled.SpecialOffersHeader>
                  <Styled.SpecialOffersTitle>
                    Special Offers
                  </Styled.SpecialOffersTitle>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('Search', {
                        selectedFilters: { offerType: 'specialOffer' },
                      })
                    }
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Styled.GreenButton>See All</Styled.GreenButton>
                  </TouchableOpacity>
                </Styled.SpecialOffersHeader>
                <FlatList
                  data={specialOffers}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => String(item.id)}
                  contentContainerStyle={{
                    paddingHorizontal: 24,
                    gap: 16,
                  }}
                  renderItem={({ item }) => (
                    <Product
                      product={item}
                      size="large"
                      liked={!!favoriteProducts.get(item.id)}
                      handleAddToFavorites={addProductToFavorites}
                    />
                  )}
                />
              </Styled.SpecialOffersContainer>
              <Styled.MostPopularContainer>
                <Styled.MostPopularHeader>
                  <Styled.MostPopularTitle>
                    Most Popular
                  </Styled.MostPopularTitle>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('MostPopular')}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Styled.GreenButton>See All</Styled.GreenButton>
                  </TouchableOpacity>
                </Styled.MostPopularHeader>
                <FlatList
                  data={allFilters}
                  keyExtractor={(item) => String(item.id)}
                  contentContainerStyle={{
                    gap: 10,
                    alignItems: 'center',
                    paddingHorizontal: 24,
                  }}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <Chip
                      onPress={() => handleFilterChange(item.filter)}
                      selected={selectedFilter === item.filter}
                      text={item.filter}
                    />
                  )}
                />
                <FlatList
                  data={products}
                  numColumns={2}
                  scrollEnabled={false}
                  keyExtractor={(item) => String(item.id)}
                  columnWrapperStyle={{
                    justifyContent: 'space-between',
                    gap: 16,
                    marginBottom: 20,
                  }}
                  contentContainerStyle={{
                    paddingHorizontal: 24,
                  }}
                  renderItem={({ item }) => (
                    <Product
                      product={item}
                      liked={!!favoriteProducts.get(item.id)}
                      handleAddToFavorites={addProductToFavorites}
                    />
                  )}
                />
              </Styled.MostPopularContainer>
            </>
          )}
        />
      </Styled.Container>
    </SafeAreaView>
  )
}
