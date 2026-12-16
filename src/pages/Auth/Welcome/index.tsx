import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  LayoutChangeEvent,
  View,
} from 'react-native'
import * as Styled from './Welcome.styles'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

import { AuthStackParamList } from 'src/navigators/AuthNavigator/AuthNavigator.types'
import { Button } from 'src/components/Elements/Button'
import { StackScreenProps } from '@react-navigation/stack'
import { StatusBar } from 'expo-status-bar'
import { theme } from 'src/styles/theme'

const WelcomeCarouselScreens = [
  {
    text: 'We provide high\nquality plants just\nfor you',
    image: require('src/assets/img/WelcomeSlideOne.png'),
  },
  {
    text: 'Your satisfaction is\nour number one\npriority',
    image: require('src/assets/img/WelcomeSlideTwo.png'),
  },
  {
    text: "Let's Shop Your\nFavorite Plants with\nPlanton Now!",
    image: require('src/assets/img/WelcomeSlideThree.png'),
  },
]

export const Welcome = ({
  navigation,
}: StackScreenProps<AuthStackParamList, 'Welcome'>) => {
  const WelcomeFadeAnim = useRef(new Animated.Value(1)).current
  const pagerRef = useRef<FlatList>(null)
  const insets = useSafeAreaInsets()
  const { width: windowWidth } = Dimensions.get('window')
  const [pagerSize, setPagerSize] = useState({ width: windowWidth, height: 0 })
  const [focusedImage, setFocusedImage] = useState(0)
  const [welcomeFadeFinished, setWelcomeFadeFinished] = useState(false)

  const handlePagerLayout = (event: LayoutChangeEvent) => {
    const { width: w, height: h } = event.nativeEvent.layout
    if (w > 0 && h > 0 && (w !== pagerSize.width || h !== pagerSize.height)) {
      setPagerSize({ width: w, height: h })
    }
  }

  const handleNextPress = () => {
    if (focusedImage < WelcomeCarouselScreens.length - 1) {
      const nextIndex = focusedImage + 1
      pagerRef.current?.scrollToIndex({ index: nextIndex, animated: true })
      setFocusedImage(nextIndex)
    } else {
      navigation.navigate('AuthMethod')
    }
  }

  useEffect(() => {
    Animated.timing(WelcomeFadeAnim, {
      toValue: 0,
      duration: 300,
      delay: 3000,
      useNativeDriver: true,
    }).start(() => setWelcomeFadeFinished(true))
  }, [WelcomeFadeAnim])

  return (
    <>
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <Styled.Container>
        <Styled.WelcomeContainer
          style={{
            opacity: WelcomeFadeAnim,
            display: welcomeFadeFinished ? 'none' : 'flex',
          }}
        >
          <Styled.WelcomeBackgroundContainer>
            <Styled.WelcomeBackground
              resizeMode="cover"
              source={require('src/assets/img/WelcomePlant.png')}
            />
          </Styled.WelcomeBackgroundContainer>
          <Styled.WelcomeInfo
            colors={[
              'transparent',
              'rgba(24, 26, 32, 0.55)',
              'rgba(24, 26, 32, 0.88)',
              '#181A20',
            ]}
            locations={[0, 0.3, 0.65, 1]}
            style={{ paddingBottom: Math.max(insets.bottom + 32, 48) }}
          >
            <Styled.WelcomeText>Welcome to 👋</Styled.WelcomeText>
            <Styled.Title numberOfLines={1} adjustsFontSizeToFit>
              Planton
            </Styled.Title>
            <Styled.WelcomeDescription>
              The best plant e-commerce & online store app of the century for
              your needs!
            </Styled.WelcomeDescription>
          </Styled.WelcomeInfo>
        </Styled.WelcomeContainer>

        <SafeAreaView
          style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
          edges={['top', 'bottom']}
        >
          <Styled.CarouselWrapper onLayout={handlePagerLayout}>
            {pagerSize.height > 0 && (
              <FlatList
                ref={pagerRef}
                data={WelcomeCarouselScreens}
                horizontal
                pagingEnabled
                bounces={false}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, idx) => String(idx)}
                getItemLayout={(_data, index) => ({
                  length: pagerSize.width,
                  offset: pagerSize.width * index,
                  index,
                })}
                onMomentumScrollEnd={(event) => {
                  const index = Math.round(
                    event.nativeEvent.contentOffset.x / pagerSize.width
                  )
                  setFocusedImage(
                    Math.max(0, Math.min(index, WelcomeCarouselScreens.length - 1))
                  )
                }}
                renderItem={({
                  item,
                }: {
                  item: { text: string; image: ImageSourcePropType }
                }) => (
                  <Styled.WelcomeSlideContainer
                    style={{
                      width: pagerSize.width,
                      height: pagerSize.height,
                    }}
                  >
                    <Styled.SlideImageWrapper>
                      <Image
                        style={{ height: '100%', width: '100%' }}
                        resizeMode="contain"
                        source={item.image}
                      />
                    </Styled.SlideImageWrapper>
                    <Styled.SlideTextContainer>
                      <Styled.WelcomeSlideText
                        numberOfLines={3}
                        adjustsFontSizeToFit
                        minimumFontScale={0.8}
                      >
                        {item.text}
                      </Styled.WelcomeSlideText>
                    </Styled.SlideTextContainer>
                  </Styled.WelcomeSlideContainer>
                )}
              />
            )}
          </Styled.CarouselWrapper>

          <Styled.DotsContainer>
            {WelcomeCarouselScreens.map((_, index) => {
              const active = index === focusedImage
              return (
                <View
                  key={index}
                  style={{
                    width: active ? 32 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: active
                      ? theme.primary[500]
                      : theme.darkColors.dark3,
                  }}
                />
              )
            })}
          </Styled.DotsContainer>

          <Styled.ButtonContainer>
            <Button onPress={handleNextPress} enableShadow>
              {focusedImage === WelcomeCarouselScreens.length - 1
                ? 'Get Started'
                : 'Next'}
            </Button>
          </Styled.ButtonContainer>
        </SafeAreaView>
      </Styled.Container>
    </>
  )
}
