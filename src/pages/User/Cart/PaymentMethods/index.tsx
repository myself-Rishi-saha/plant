import * as CheckoutStyled from '../Checkout/Checkout.styles'
import * as Styled from './PaymentMethods.styles'

import React, { useContext, useEffect, useState } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import BottomSheet from '@gorhom/bottom-sheet'
import { Button } from 'src/components/Elements/Button'
import { CartStackParamList } from 'src/navigators/CartNavigator/CartNavigator.types'
import { Checkbox } from 'src/components/Form/Elements/Checkbox'
import { ConfirmPinOverlay } from 'src/pages/User/SetupSecurity/ConfirmPinOverlay'
import { EReceiptData } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { FlatList } from 'react-native'
import { FontAwesome5 } from '@expo/vector-icons'
import { Modal } from 'src/components/Elements/Modal'
import { PaymentMethodType } from 'src/types/paymentMethod'
import { StackScreenProps } from '@react-navigation/stack'
import { SuccessShield } from 'src/assets/svg/SuccessShield'
import { getCreditBalance } from 'src/api/balances'
import { getPaymentMethods } from 'src/api/paymentMethods'
import { purchaseCartProducts } from 'src/api/cart'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const PaymentMethods = ({
  navigation,
  route,
}: StackScreenProps<CartStackParamList, 'PaymentMethods'>) => {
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
  const orderSummary = route.params

  const handlePurchasingItems = async () => {
    if (!selectedPaymentMethod?.id || submitting) return
    setSubmitting(true)
    const { data, error } = await purchaseCartProducts({
      payment_id: selectedPaymentMethod.id,
    })
    setSubmitting(false)
    if (data) {
      setSuccessModalIsOpen(true)
    }

    if (error && (error?.code || error?.message)) {
      setModalErrorText(
        `error with completing your purchase. message/code: ${
          error?.message || error?.code
        }`
      )
    }
  }

  useEffect(() => {
    const getAllPaymentMethods = async () => {
      setLoading(true)
      const { data } = await getPaymentMethods()
      const userBalanceInfo = await getCreditBalance()
      setAllPaymentMethods(() => {
        const newPaymentMethods = (data || []).map((paymentMethod) =>
          paymentMethod.title.toLowerCase().includes('wallet')
            ? {
                balance: `${userBalanceInfo?.data?.balance ?? 0}`,
                ...paymentMethod,
              }
            : paymentMethod
        )
        return newPaymentMethods
      })
      setLoading(false)
    }
    getAllPaymentMethods()
  }, [])

  const buildOrderReceipt = (): EReceiptData => {
    const now = new Date()
    const formattedDate = `${now.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })} | ${now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })}`
    const firstItem = orderSummary?.items?.[0]
    const itemCount = orderSummary?.items?.length ?? 1
    const txSeed = String(Date.now()).slice(-8)
    const amount = orderSummary?.amount ?? 0
    const shipping = orderSummary?.shipping ?? 0
    const promoDiscount = orderSummary?.promoDiscount ?? 0
    const total = orderSummary?.total ?? Math.max(0, amount + shipping - promoDiscount)

    return {
      id: txSeed,
      transactionId: `PTN${txSeed}`,
      barcodeDigits: `${txSeed.slice(0, 6)}   ${String(Number(txSeed) + 123456).slice(0, 6)}`,
      title:
        itemCount > 1
          ? `${firstItem?.name || 'Planton Order'} +${itemCount - 1} more`
          : firstItem?.name || 'Planton Order',
      subtitle: `Qty = ${
        orderSummary?.items?.reduce((acc, item) => acc + item.quantity, 0) ?? 1
      }`,
      items: orderSummary?.items?.map((item) => ({
        name: item.name,
        image: item.image?.[0],
        quantity: item.quantity,
        price: item.price,
      })),
      amount: amount + shipping,
      promoDiscount,
      total,
      paymentMethod: selectedPaymentMethod?.title || 'My E-Wallet',
      date: formattedDate,
      status: 'Paid',
      category: 'Orders',
    }
  }

  return (
    <>
      <Modal open={successModalIsOpen}>
        <Styled.ModalContainer>
          <SuccessShield />
          <Styled.ModalInfo>
            <Styled.ModalTitle>Order Successful!</Styled.ModalTitle>
            <Styled.ModalDesc>
              You have successfully made order
            </Styled.ModalDesc>
          </Styled.ModalInfo>
          <Styled.ModalButtons>
            <Styled.ModalViewOrderButton
              onPress={() => {
                setSuccessModalIsOpen(false)
                const parent = navigation.getParent()
                navigation.popToTop()
                parent?.navigate('OrdersNav')
              }}
            >
              View Order
            </Styled.ModalViewOrderButton>
            <Styled.ModalViewReceiptButton
              variant="secondary"
              onPress={() => {
                const receipt = buildOrderReceipt()
                setSuccessModalIsOpen(false)
                const parent = navigation.getParent()
                navigation.popToTop()
                parent?.navigate('WalletNav', {
                  screen: 'EReceipt',
                  params: { receipt },
                  initial: false,
                })
              }}
            >
              View E-Receipt
            </Styled.ModalViewReceiptButton>
          </Styled.ModalButtons>
        </Styled.ModalContainer>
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
          <Styled.Title>
            Select the payment method you want to use.
          </Styled.Title>
        )}
        renderItem={({ item }) => (
          <Styled.PaymentMiniCard
            shadowProps={{ style: { borderRadius: 16 } }}
            onPress={() => setSelectedPaymentMethod(item)}
          >
            <FontAwesome5
              name={item.icon_name}
              size={26}
              color={`${item.color}`}
            />
            <Styled.PaymentTitle>{item.title}</Styled.PaymentTitle>
            <Styled.PaymentBalance>
              {item.balance ? `₹${Number(item.balance).toLocaleString('en-IN')}` : ``}
            </Styled.PaymentBalance>
            <Checkbox
              disableBuiltInState
              rounded
              onPress={() => setSelectedPaymentMethod(item)}
              isChecked={item.title === selectedPaymentMethod?.title}
              size={20}
            />
          </Styled.PaymentMiniCard>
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
            Confirm Payment
          </Button>
        </CheckoutStyled.BottomSheetContainer>
      </BottomSheet>
      <ConfirmPinOverlay
        open={pinModalOpen}
        subtitle="Enter your PIN to confirm payment"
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
