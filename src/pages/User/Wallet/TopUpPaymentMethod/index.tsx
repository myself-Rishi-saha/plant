import * as CheckoutStyled from '../../Cart/Checkout/Checkout.styles'
import * as PaymentMethodsStyled from 'src/pages/User/Cart/PaymentMethods/PaymentMethods.styles'
import * as Styled from './TopUpPaymentMethod.styles'

import React, { useContext, useEffect, useState } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import BottomSheet from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { ConfirmPinOverlay } from 'src/pages/User/SetupSecurity/ConfirmPinOverlay'
import { Alert, FlatList } from 'react-native'
import { FontAwesome5 } from '@expo/vector-icons'
import { Modal } from 'src/components/Elements/Modal'
import { PaymentMethodType } from 'src/types/paymentMethod'
import { StackScreenProps } from '@react-navigation/stack'
import { SuccessShield } from 'src/assets/svg/SuccessShield'
import {
  EReceiptData,
  WalletStackParamList,
} from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { getPaymentMethods } from 'src/api/paymentMethods'
import { theme } from 'src/styles/theme'
import { topUpUserWallet } from 'src/api/balances'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const TopUpPaymentMethod = ({
  route,
  navigation,
}: StackScreenProps<WalletStackParamList, 'TopUpPaymentMethod'>) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethodType | null>(null)

  const [allPaymentMethods, setAllPaymentMethods] = useState<
    PaymentMethodType[] | []
  >([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [successModalIsOpen, setSuccessModalIsOpen] = useState(false)
  const [pinModalOpen, setPinModalOpen] = useState(false)
  const { setModalErrorText } = useContext(AppContext)
  const insets = useSafeAreaInsets()
  const { topUpAmount } = route.params

  useEffect(() => {
    const getAllPaymentMethods = async () => {
      setLoading(true)
      const { data } = await getPaymentMethods()
      setAllPaymentMethods(() => {
        const newPaymentMethods = (data || []).filter(
          (method) => !method.title.toLowerCase().includes('wallet')
        )
        return newPaymentMethods
      })
      setLoading(false)
    }
    getAllPaymentMethods()
  }, [])

  const handlePurchasingItems = async () => {
    if (submitting) return
    setSubmitting(true)
    const { data, error } = await topUpUserWallet({
      amount: topUpAmount,
    })
    setSubmitting(false)
    if (data) {
      setSuccessModalIsOpen(true)
    } else if (error) {
      setModalErrorText(
        `Error topping up your e-wallet. ${error?.message || error?.code || ''}`
      )
    }
  }

  const buildTopUpReceipt = (): EReceiptData => {
    const now = new Date()
    const txSeed = String(Date.now()).slice(-8)
    const formattedDate = `${now.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })} | ${now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })}`

    return {
      id: txSeed,
      transactionId: `PTN${txSeed}`,
      barcodeDigits: `${txSeed.slice(0, 6)}   ${String(Number(txSeed) + 654321).slice(0, 6)}`,
      title: 'Top Up Wallet',
      subtitle: 'Planton E-Wallet',
      amount: Number(topUpAmount),
      promoDiscount: 0,
      total: Number(topUpAmount),
      paymentMethod: selectedPaymentMethod?.title || 'UPI / Card',
      date: formattedDate,
      status: 'Paid',
      category: 'Top Ups',
    }
  }

  return (
    <>
      <Modal open={successModalIsOpen}>
        <PaymentMethodsStyled.ModalContainer>
          <SuccessShield />
          <PaymentMethodsStyled.ModalInfo>
            <PaymentMethodsStyled.ModalTitle>
              Top Up Successful!
            </PaymentMethodsStyled.ModalTitle>
            <Styled.ModalDesc>
              You have successfully top up e-wallet for ₹
              {Number(topUpAmount).toLocaleString('en-IN')}
            </Styled.ModalDesc>
          </PaymentMethodsStyled.ModalInfo>
          <PaymentMethodsStyled.ModalButtons>
            <PaymentMethodsStyled.ModalViewOrderButton
              onPress={() => {
                setSuccessModalIsOpen(false)
                navigation.navigate('EReceipt', {
                  receipt: buildTopUpReceipt(),
                })
              }}
            >
              View E-Receipt
            </PaymentMethodsStyled.ModalViewOrderButton>
            <PaymentMethodsStyled.ModalViewReceiptButton
              variant="secondary"
              onPress={() => {
                setSuccessModalIsOpen(false)
                navigation.navigate('MyWallet')
              }}
            >
              Cancel
            </PaymentMethodsStyled.ModalViewReceiptButton>
          </PaymentMethodsStyled.ModalButtons>
        </PaymentMethodsStyled.ModalContainer>
      </Modal>
      <FlatList
        contentContainerStyle={{
          gap: 25,
          padding: 20,
          paddingBottom: 140 + insets.bottom,
        }}
        data={allPaymentMethods}
        keyExtractor={(item, index) => String(item.id ?? index)}
        refreshing={Boolean(loading)}
        indicatorStyle="white"
        ListHeaderComponent={() => (
          <PaymentMethodsStyled.Title>
            Select the top up method you want to use.
          </PaymentMethodsStyled.Title>
        )}
        ListFooterComponent={() => (
          <Button
            variant="secondary"
            onPress={() =>
              Alert.alert(
                'Add New Card',
                'Manage your saved cards in Profile > Payment.'
              )
            }
          >
            Add New Card
          </Button>
        )}
        renderItem={({ item }) => (
          <PaymentMethodsStyled.PaymentMiniCard
            shadowProps={{ style: { borderRadius: 16 } }}
            onPress={() => setSelectedPaymentMethod(item)}
          >
            <FontAwesome5
              name={item.icon_name}
              size={26}
              color={`${item.color}`}
            />
            <PaymentMethodsStyled.PaymentTitle>
              {item.title}
            </PaymentMethodsStyled.PaymentTitle>
            <PaymentMethodsStyled.PaymentBalance>
              {item.balance ? `₹${Number(item.balance).toLocaleString('en-IN')}` : ``}
            </PaymentMethodsStyled.PaymentBalance>
            <Checkbox
              disableBuiltInState
              rounded
              onPress={() => setSelectedPaymentMethod(item)}
              isChecked={item.title === selectedPaymentMethod?.title}
              size={20}
            />
          </PaymentMethodsStyled.PaymentMiniCard>
        )}
      />
      <BottomSheet
        backgroundStyle={{
          backgroundColor: theme.darkColors.dark1,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderRadius: 0,
          borderTopWidth: 1,
          borderColor: theme.darkColors.dark3,
        }}
        snapPoints={[110 + insets.bottom]}
        enableOverDrag={false}
        handleStyle={{ display: 'none' }}
      >
        <CheckoutStyled.BottomSheetContainer
          style={{ paddingBottom: 24 + insets.bottom }}
        >
          <Button
            shadowProps={{
              style: { borderRadius: 20 },
              containerStyle: { flex: 1, minWidth: undefined },
            }}
            enableShadow={Boolean(selectedPaymentMethod?.title && !submitting)}
            loading={submitting}
            disabled={!selectedPaymentMethod?.title || submitting}
            onPress={() => setPinModalOpen(true)}
          >
            Continue
          </Button>
        </CheckoutStyled.BottomSheetContainer>
      </BottomSheet>
      <ConfirmPinOverlay
        open={pinModalOpen}
        subtitle="Enter your PIN to confirm top up"
        loading={submitting}
        onClose={() => setPinModalOpen(false)}
        onConfirm={async () => {
          setPinModalOpen(false)
          await handlePurchasingItems()
        }}
      />
    </>
  )
}
