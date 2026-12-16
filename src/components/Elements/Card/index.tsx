import * as Styled from './Card.styles'

import { FontAwesome, Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { View } from 'react-native'
import { WalletStackParamList } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { theme } from 'src/styles/theme'

interface Props {
  username: string
  balance: number
  navigation: StackNavigationProp<WalletStackParamList, 'MyWallet', undefined>
}

export const Card = ({ username, balance, navigation }: Props) => {
  return (
    <Styled.Container
      source={require('src/assets/img/CardBg.png')}
      imageStyle={{ borderRadius: 40 }}
      resizeMode="cover"
    >
      <Styled.Top>
        <Styled.TopCardDetails>
          <Styled.CardName>{username}</Styled.CardName>
          <Styled.CardNumber>●●●● ●●●● ●●●● 3629</Styled.CardNumber>
        </Styled.TopCardDetails>
        <Styled.CardLogos>
          <FontAwesome name="cc-visa" size={32} color="white" />
          <Styled.MastercardMark>
            <Styled.MastercardCircleLeft />
            <Styled.MastercardCircleRight />
          </Styled.MastercardMark>
        </Styled.CardLogos>
      </Styled.Top>
      <Styled.Bottom>
        <Styled.BalanceContainer>
          <Styled.BalanceTitle>Your balance</Styled.BalanceTitle>
          <Styled.BalanceNumber
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
          >
            ₹{balance?.toLocaleString('en-IN') ?? 0}
          </Styled.BalanceNumber>
        </Styled.BalanceContainer>
        <Styled.TopUpButton
          textProps={{ style: { color: theme.primary[500] } }}
          onPress={() => navigation.navigate('ChooseAmount')}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="wallet-outline" size={16} color={theme.primary[500]} />
            <Styled.TopUpLabel>Top Up</Styled.TopUpLabel>
          </View>
        </Styled.TopUpButton>
      </Styled.Bottom>
    </Styled.Container>
  )
}
