import * as Styled from './RemoveItemSheet.styles'

import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import React, { useContext } from 'react'

import { AppContext } from 'src/contexts/AppContext'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { deleteCartProduct } from 'src/api/cart'
import { productWithQuantityType } from 'src/types/product'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface Props {
  sheetRef: React.RefObject<BottomSheetModalMethods>
  handleProductDelete: (product: productWithQuantityType) => void
  closeRemoveItemSheet: () => void
  selectedProduct?: productWithQuantityType
  refreshProducts: () => void
}

export const RemoveItemSheet = ({
  sheetRef,
  closeRemoveItemSheet,
  handleProductDelete,
  selectedProduct,
  refreshProducts,
}: Props) => {
  const insets = useSafeAreaInsets()
  const { setModalErrorText } = useContext(AppContext)
  const handleProductRemoval = async () => {
    if (!selectedProduct?.id) return
    const { data, error } = await deleteCartProduct({ id: selectedProduct.id })
    const removedData = data as { quantity?: number } | null
    if (error || (removedData && !removedData.quantity)) {
      setModalErrorText(
        `There was an error when trying to remove the item from cart.${
          error?.code ? ` error code: ${error.code}` : ''
        }`
      )
      return
    }
    refreshProducts()
    sheetRef.current?.close()
  }

  return (
    <BottomSheetModal
      enablePanDownToClose
      ref={sheetRef}
      index={0}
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
        borderRadius: 40,
      }}
      snapPoints={[428 + insets.bottom]}
    >
      <Styled.Container style={{ paddingBottom: 24 + insets.bottom }}>
        <Styled.Title>Remove From Cart?</Styled.Title>
        <Styled.StyledMiniProduct
          disableDelete
          disableChangeQuantity
          handleDelete={handleProductDelete}
          productInfo={selectedProduct}
          initialQuantity={selectedProduct?.quantity}
        />
        <Styled.Actions>
          <Styled.CancelButton
            variant="secondary"
            onPress={() => closeRemoveItemSheet()}
          >
            Cancel
          </Styled.CancelButton>
          <Styled.AcceptButton onPress={() => handleProductRemoval()}>
            Yes, Remove
          </Styled.AcceptButton>
        </Styled.Actions>
      </Styled.Container>
    </BottomSheetModal>
  )
}
