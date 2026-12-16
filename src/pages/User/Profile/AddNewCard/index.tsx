import * as Styled from './AddNewCard.styles'

import React, { useContext, useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { FontAwesome } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Calendar } from 'src/assets/svg/Calendar'
import { Button } from 'src/components/Elements/Button'
import { AppContext } from 'src/contexts/AppContext'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'
import { SAVED_CARDS_STORAGE_KEY } from '../Payments'

const formatCardNumber = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

const formatExpiryDate = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export const AddNewCard = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'AddNewCard'>) => {
  const insets = useSafeAreaInsets()
  const { user } = useContext(AppContext)

  const [cardName, setCardName] = useState(
    user?.user_metadata?.full_name || ''
  )
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const cleanDigits = cardNumber.replace(/\D/g, '')
  const isVisa = cleanDigits.startsWith('4')

  const handleAddCard = async () => {
    const nextErrors: Record<string, string> = {}
    if (!cardName.trim()) nextErrors.cardName = 'Enter cardholder name'
    if (cleanDigits.length < 12)
      nextErrors.cardNumber = 'Enter a valid card number'
    if (!/^\d{2}\/\d{2}$/.test(expiryDate))
      nextErrors.expiryDate = 'Use MM/YY format'
    if (cvv.replace(/\D/g, '').length < 3) nextErrors.cvv = 'Enter valid CVV'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const last4 = cleanDigits.slice(-4)
    const newCard = {
      id: Date.now(),
      title: `•••• •••• •••• ${last4}`,
      icon_name: isVisa ? 'cc-visa' : 'cc-mastercard',
      color: theme.other.white,
    }

    try {
      const existingRaw = await AsyncStorage.getItem(SAVED_CARDS_STORAGE_KEY)
      const existing = existingRaw ? JSON.parse(existingRaw) : []
      const updated = Array.isArray(existing)
        ? [...existing, newCard]
        : [newCard]
      await AsyncStorage.setItem(
        SAVED_CARDS_STORAGE_KEY,
        JSON.stringify(updated)
      )
    } catch (err) {
      console.log(err)
    }

    navigation.goBack()
  }

  return (
    <Styled.SafeContainer>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 24,
            gap: 20,
          }}
        >
          <Styled.CardPreview
            source={require('src/assets/img/CardBg.png')}
            imageStyle={{ borderRadius: 28 }}
            resizeMode="cover"
          >
            <Styled.CardTopRow>
              <Styled.CardBrandTitle>Planton Card</Styled.CardBrandTitle>
              <Styled.CardNetworkRow>
                {isVisa ? (
                  <FontAwesome
                    name="cc-visa"
                    size={28}
                    color={theme.other.white}
                  />
                ) : (
                  <Styled.MastercardMark>
                    <Styled.MastercardCircleLeft />
                    <Styled.MastercardCircleRight />
                  </Styled.MastercardMark>
                )}
              </Styled.CardNetworkRow>
            </Styled.CardTopRow>

            <Styled.CardNumberPreview numberOfLines={1}>
              {cardNumber || '•••• •••• •••• ••••'}
            </Styled.CardNumberPreview>

            <Styled.CardBottomRow>
              <Styled.CardMetaCol style={{ flex: 1, paddingRight: 12 }}>
                <Styled.CardMetaLabel>Card Holder name</Styled.CardMetaLabel>
                <Styled.CardMetaValue numberOfLines={1}>
                  {cardName || 'Andrew Ainsley'}
                </Styled.CardMetaValue>
              </Styled.CardMetaCol>
              <Styled.CardMetaCol style={{ marginRight: 18 }}>
                <Styled.CardMetaLabel>Expiry date</Styled.CardMetaLabel>
                <Styled.CardMetaValue>
                  {expiryDate || '09/26'}
                </Styled.CardMetaValue>
              </Styled.CardMetaCol>
              <Styled.MastercardMark>
                <Styled.MastercardCircleLeft />
                <Styled.MastercardCircleRight />
              </Styled.MastercardMark>
            </Styled.CardBottomRow>
          </Styled.CardPreview>

          <Styled.FieldGroup>
            <Styled.FieldLabel>Card Name</Styled.FieldLabel>
            <Styled.InputBox
              focused={focusedField === 'cardName'}
              hasError={!!errors.cardName}
            >
              <Styled.StyledTextInput
                value={cardName}
                onChangeText={(text) => {
                  setCardName(text)
                  if (errors.cardName)
                    setErrors((prev) => ({ ...prev, cardName: '' }))
                }}
                placeholder="Andrew Ainsley"
                placeholderTextColor={theme.greyscale[500]}
                onFocus={() => setFocusedField('cardName')}
                onBlur={() => setFocusedField(null)}
              />
            </Styled.InputBox>
            {!!errors.cardName && (
              <Styled.ErrorText>{errors.cardName}</Styled.ErrorText>
            )}
          </Styled.FieldGroup>

          <Styled.FieldGroup>
            <Styled.FieldLabel>Card Number</Styled.FieldLabel>
            <Styled.InputBox
              focused={focusedField === 'cardNumber'}
              hasError={!!errors.cardNumber}
            >
              <Styled.StyledTextInput
                value={cardNumber}
                onChangeText={(text) => {
                  setCardNumber(formatCardNumber(text))
                  if (errors.cardNumber)
                    setErrors((prev) => ({ ...prev, cardNumber: '' }))
                }}
                placeholder="2672 4738 7837 7285"
                placeholderTextColor={theme.greyscale[500]}
                keyboardType="number-pad"
                maxLength={19}
                onFocus={() => setFocusedField('cardNumber')}
                onBlur={() => setFocusedField(null)}
              />
            </Styled.InputBox>
            {!!errors.cardNumber && (
              <Styled.ErrorText>{errors.cardNumber}</Styled.ErrorText>
            )}
          </Styled.FieldGroup>

          <Styled.FieldRow>
            <Styled.FieldCol>
              <Styled.FieldLabel>Expiry Date</Styled.FieldLabel>
              <Styled.InputBox
                focused={focusedField === 'expiryDate'}
                hasError={!!errors.expiryDate}
              >
                <Styled.StyledTextInput
                  value={expiryDate}
                  onChangeText={(text) => {
                    setExpiryDate(formatExpiryDate(text))
                    if (errors.expiryDate)
                      setErrors((prev) => ({ ...prev, expiryDate: '' }))
                  }}
                  placeholder="09/26"
                  placeholderTextColor={theme.greyscale[500]}
                  keyboardType="number-pad"
                  maxLength={5}
                  onFocus={() => setFocusedField('expiryDate')}
                  onBlur={() => setFocusedField(null)}
                />
                <Calendar />
              </Styled.InputBox>
              {!!errors.expiryDate && (
                <Styled.ErrorText>{errors.expiryDate}</Styled.ErrorText>
              )}
            </Styled.FieldCol>

            <Styled.FieldCol>
              <Styled.FieldLabel>CVV</Styled.FieldLabel>
              <Styled.InputBox
                focused={focusedField === 'cvv'}
                hasError={!!errors.cvv}
              >
                <Styled.StyledTextInput
                  value={cvv}
                  onChangeText={(text) => {
                    setCvv(text.replace(/\D/g, '').slice(0, 4))
                    if (errors.cvv) setErrors((prev) => ({ ...prev, cvv: '' }))
                  }}
                  placeholder="699"
                  placeholderTextColor={theme.greyscale[500]}
                  keyboardType="number-pad"
                  maxLength={4}
                  secureTextEntry
                  onFocus={() => setFocusedField('cvv')}
                  onBlur={() => setFocusedField(null)}
                />
              </Styled.InputBox>
              {!!errors.cvv && (
                <Styled.ErrorText>{errors.cvv}</Styled.ErrorText>
              )}
            </Styled.FieldCol>
          </Styled.FieldRow>
        </ScrollView>

        <Styled.FooterContainer
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
        >
          <Button enableShadow onPress={handleAddCard}>
            Add
          </Button>
        </Styled.FooterContainer>
      </KeyboardAvoidingView>
    </Styled.SafeContainer>
  )
}
