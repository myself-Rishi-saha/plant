import {
  Animated,
  Dimensions,
  Image,
  ImageSourcePropType,
} from 'react-native'
import * as Styled from './Welcome.styles'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

import { AuthStackParamList } from 'src/navigators/AuthNavigator/AuthNavigator.types'
import Carousel from 'react-native-reanimated-carousel'
import Dots from 'react-native-dots-pagination'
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
  const carouselRef = useRef<any>(null)
  const insets = useSafeAreaInsets()
  const { width, height } = Dimensions.get('window')
  const [focusedImage, setFocusedImage] = useState(0)
  const [welcomeFadeFinished, setWelcomeFadeFinished] = useState(false)

  const carouselHeight = Math.max(
    height - insets.top - insets.bottom - 140,
    420
  )
  const slideImageHeight = Math.round(carouselHeight * 0.64)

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
          <Styled.CarouselWrapper>
            <Carousel
              ref={carouselRef}
              width={width}
              enabled={false}
              height={carouselHeight}
              loop={false}
              data={WelcomeCarouselScreens}
              scrollAnimationDuration={300}
              onSnapToItem={(index) => setFocusedImage(index)}
              renderItem={({
                item,
              }: {
                item: { text: string; image: ImageSourcePropType }
              }) => (
                <Styled.WelcomeSlideContainer>
                  <Styled.SlideImageWrapper style={{ height: slideImageHeight }}>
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
                      minimumFontScale={0.85}
                    >
                      {item.text}
                    </Styled.WelcomeSlideText>
                  </Styled.SlideTextContainer>
                </Styled.WelcomeSlideContainer>
              )}
            />
          </Styled.CarouselWrapper>

          <Styled.DotsContainer>
            <Dots
              activeColor={theme.primary[500]}
              passiveColor={theme.darkColors.dark3}
              alignDotsOnXAxis
              activeDotWidth={32}
              activeDotHeight={8}
              passiveDotWidth={8}
              passiveDotHeight={8}
              marginHorizontal={3}
              paddingVertical={0}
              active={focusedImage}
              length={WelcomeCarouselScreens.length}
            />
          </Styled.DotsContainer>

          <Styled.ButtonContainer>
            <Styled.StyledButton
              onPress={() =>
                focusedImage !== WelcomeCarouselScreens.length - 1
                  ? carouselRef?.current?.next()
                  : navigation.navigate('AuthMethod')
              }
              enableShadow
            >
              {focusedImage === WelcomeCarouselScreens.length - 1
                ? 'Get Started'
                : 'Next'}
            </Styled.StyledButton>
          </Styled.ButtonContainer>
        </SafeAreaView>
      </Styled.Container>
    </>
  )
}
