import * as Styled from './ChooseAmount.styles'

import React, { useEffect } from 'react'

import { Button } from 'src/components/Elements/Button'
import { StackScreenProps } from '@react-navigation/stack'
import { WalletStackParamList } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { theme } from 'src/styles/theme'
import { topUpAmounts } from 'src/constants/topUpAmounts'
import { useForm } from 'react-hook-form'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const ChooseAmount = ({
  navigation,
}: StackScreenProps<WalletStackParamList, 'ChooseAmount'>) => {
  const insets = useSafeAreaInsets()
  const { control, reset, handleSubmit, watch } = useForm()

  const changeCurrentAmount = (amount: number) => {
    reset({ topUpAmount: `${amount}` })
  }

  useEffect(() => {
    reset({ topUpAmount: `0` })
  }, [])

  const handleFormSubmit = ({ topUpAmount }: { topUpAmount: string }) => {
    navigation.navigate('TopUpPaymentMethod', {
      topUpAmount: Number(topUpAmount),
    })
  }

  const currentAmount = Number(watch('topUpAmount')) || 0

  return (
    <Styled.Container
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        padding: 24,
        paddingBottom: 24 + insets.bottom,
        gap: 20,
      }}
    >
      <Styled.Title>Enter the amount of top up</Styled.Title>
      <Styled.AmountInput
        name="topUpAmount"
        mask="₹999999999"
        type="number"
        control={control}
        placeholder=""
        inputProps={{
          placeholderTextColor: theme.primary[500],
          style: {
            color: theme.primary[500],
            fontSize: 44,
            fontWeight: '700',
          },
          textAlign: 'center',
          textAlignVertical: 'center',
          verticalAlign: 'middle',
          keyboardType: 'number-pad',
        }}
        inputWrapProps={{ style: { paddingRight: 0, paddingLeft: 0 } }}
      />
      {topUpAmounts.map((amountArray, index) => (
        <Styled.AmountsContainer key={index}>
          {amountArray.map((amount, chipIndex) => (
            <Styled.AmountChip
              key={chipIndex}
              selected={currentAmount === amount}
              onPress={() => changeCurrentAmount(amount)}
            >
              <Styled.AmountChipText>
                ₹{amount?.toLocaleString('en-IN')}
              </Styled.AmountChipText>
            </Styled.AmountChip>
          ))}
        </Styled.AmountsContainer>
      ))}
      <Button
        enableShadow={currentAmount > 0}
        disabled={currentAmount <= 0}
        onPress={() => handleSubmit(handleFormSubmit)()}
      >
        Continue
      </Button>
    </Styled.Container>
  )
}
