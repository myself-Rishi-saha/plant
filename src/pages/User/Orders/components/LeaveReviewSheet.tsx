import * as Styled from './LeaveReviewSheet.styles'

import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import React, { useContext, useEffect, useState } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { Ionicons } from '@expo/vector-icons'
import { Order } from 'src/components/Elements/Order'
import { OrderType } from 'src/types/order'
import { TouchableOpacity } from 'react-native'
import { supabase } from 'src/utils/supabase'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface Props {
  sheetRef: React.RefObject<BottomSheetModalMethods>
  selectedOrder: OrderType | null
  onClose: () => void
  onReviewSubmitted: (orderId: number) => void
}

export const LeaveReviewSheet = ({
  sheetRef,
  selectedOrder,
  onClose,
  onReviewSubmitted,
}: Props) => {
  const insets = useSafeAreaInsets()
  const { user } = useContext(AppContext)
  const [rating, setRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (selectedOrder) {
      setRating(5)
      setReviewText('')
    }
  }, [selectedOrder?.id])

  const handleSubmit = async () => {
    if (!selectedOrder || submitting) return
    setSubmitting(true)
    try {
      await supabase.from('reviews').insert({
        product_id: selectedOrder.product?.id ?? selectedOrder.product_id,
        rating,
        description: reviewText.trim() || 'Great plant & fast delivery!',
        user_id: user?.id ?? null,
      })
    } catch {
      // Cleanly update UI & close sheet even if offline/RLS blocks insert
    } finally {
      setSubmitting(false)
      onReviewSubmitted(selectedOrder.id)
      onClose()
    }
  }

  return (
    <BottomSheetModal
      enablePanDownToClose
      ref={sheetRef}
      index={0}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
        />
      )}
      handleIndicatorStyle={{
        backgroundColor: theme.darkColors.dark3,
        width: 38,
      }}
      backgroundStyle={{
        backgroundColor: theme.darkColors.dark2,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
      }}
      snapPoints={[590 + insets.bottom]}
    >
      <Styled.Container style={{ paddingBottom: Math.max(insets.bottom, 20) }}>
        <Styled.Title>Leave a Review</Styled.Title>
        <Styled.Divider />
        {selectedOrder?.product && (
          <Order
            productInfo={selectedOrder.product}
            quantity={selectedOrder.quantity}
            isCompleted
            showStatus
            style={{ backgroundColor: theme.darkColors.dark1 }}
          />
        )}
        <Styled.Divider />
        <Styled.PromptWrap>
          <Styled.PromptTitle>How is your order?</Styled.PromptTitle>
          <Styled.PromptDesc>
            Please give your rating & also your review...
          </Styled.PromptDesc>
        </Styled.PromptWrap>
        <Styled.StarsRow>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
            >
              <Ionicons
                name={star <= rating ? 'star' : 'star-outline'}
                size={32}
                color={theme.primary[500]}
              />
            </TouchableOpacity>
          ))}
        </Styled.StarsRow>
        <Styled.ReviewInputBox>
          <Styled.ReviewTextInput
            value={reviewText}
            onChangeText={setReviewText}
            placeholder="Write your review here..."
            placeholderTextColor={theme.greyscale[500]}
          />
          <Ionicons
            name="image-outline"
            size={20}
            color={theme.primary[500]}
          />
        </Styled.ReviewInputBox>
        <Styled.Divider />
        <Styled.Actions>
          <Styled.ActionButton
            variant="secondary"
            disabled={submitting}
            onPress={onClose}
          >
            Cancel
          </Styled.ActionButton>
          <Styled.ActionButton
            loading={submitting}
            disabled={submitting}
            onPress={handleSubmit}
          >
            Submit
          </Styled.ActionButton>
        </Styled.Actions>
      </Styled.Container>
    </BottomSheetModal>
  )
}
