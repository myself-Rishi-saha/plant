import * as Styled from './ChooseAmount.styles'

import React, { useState } from 'react'
import { Text, View } from 'react-native'

import { Button } from 'src/components/Elements/Button'
import { NumericKeypad } from 'src/pages/User/SetupSecurity/NumericKeypad'
import { StackScreenProps } from '@react-navigation/stack'
import { WalletStackParamList } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { theme } from 'src/styles/theme'
import { topUpAmounts } from 'src/constants/topUpAmounts'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const ChooseAmount = ({
  navigation,
}: StackScreenProps<WalletStackParamList, 'ChooseAmount'>) => {
  const insets = useSafeAreaInsets()
  const [amountText, setAmountText] = useState('1000')

  const currentAmount = Number(amountText) || 0

  const handleDigitPress = (digit: string) => {
    setAmountText((prev) => {
      const next = prev === '0' ? digit : prev + digit
      return next.length > 7 ? prev : next
    })
  }

  const handleBackspacePress = () => {
    setAmountText((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)))
  }

  const handleFormSubmit = () => {
    if (currentAmount <= 0) return
    navigation.navigate('TopUpPaymentMethod', {
      topUpAmount: currentAmount,
    })
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}>
      <Styled.Container
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 24,
          gap: 18,
          flexGrow: 1,
          justifyContent: 'center',
        }}
      >
        <Styled.Title>Enter the amount of top up</Styled.Title>
        <View
          style={{
            borderWidth: 2,
            borderColor: theme.primary[500],
            borderRadius: 24,
            paddingVertical: 24,
            paddingHorizontal: 20,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{
              color: theme.primary[500],
              fontSize: 44,
              fontWeight: '700',
            }}
          >
            ₹{currentAmount.toLocaleString('en-IN')}
          </Text>
        </View>
        {topUpAmounts.map((amountArray, index) => (
          <Styled.AmountsContainer key={index}>
            {amountArray.map((amount, chipIndex) => (
              <Styled.AmountChip
                key={chipIndex}
                selected={currentAmount === amount}
                onPress={() => setAmountText(String(amount))}
              >
                <Styled.AmountChipText>
                  ₹{amount?.toLocaleString('en-IN')}
                </Styled.AmountChipText>
              </Styled.AmountChip>
            ))}
          </Styled.AmountsContainer>
        ))}
        <View style={{ paddingTop: 6 }}>
          <Button
            enableShadow={currentAmount > 0}
            disabled={currentAmount <= 0}
            onPress={handleFormSubmit}
          >
            Continue
          </Button>
        </View>
      </Styled.Container>
      <NumericKeypad
        onDigitPress={handleDigitPress}
        onBackspacePress={handleBackspacePress}
        bottomInset={insets.bottom}
      />
    </View>
  )
}
