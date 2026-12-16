import React from 'react'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import styled from 'styled-components/native'
import { Button } from 'src/components/Elements/Button'
import { theme } from 'src/styles/theme'
import { HeadingFour, HeadingFive } from 'src/styles/utils/typography'

interface LogoutSheetProps {
  sheetRef: React.RefObject<BottomSheetModalMethods>
  onCancel: () => void
  onConfirm: () => void
}

export const LogoutSheet = ({
  sheetRef,
  onCancel,
  onConfirm,
}: LogoutSheetProps) => {
  const insets = useSafeAreaInsets()

  return (
    <BottomSheetModal
      enablePanDownToClose
      ref={sheetRef}
      index={0}
      snapPoints={[270 + insets.bottom]}
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.65}
        />
      )}
      backgroundStyle={{
        backgroundColor: theme.darkColors.dark2,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
      }}
      handleIndicatorStyle={{
        backgroundColor: theme.darkColors.dark3,
        width: 38,
        height: 4,
      }}
    >
      <SheetContainer style={{ paddingBottom: Math.max(insets.bottom, 24) + 8 }}>
        <Title>Logout</Title>
        <Divider />
        <ConfirmText>Are you sure you want to log out?</ConfirmText>
        <ActionsRow>
          <PillButton variant="secondary" onPress={onCancel}>
            Cancel
          </PillButton>
          <PillButton enableShadow onPress={onConfirm}>
            Yes, Logout
          </PillButton>
        </ActionsRow>
      </SheetContainer>
    </BottomSheetModal>
  )
}

const SheetContainer = styled.View`
  flex: 1;
  padding: 12px 24px 28px 24px;
  justify-content: space-between;
  align-items: center;
`

const Title = styled.Text`
  ${HeadingFour}
  color: ${({ theme }) => theme.status.error};
  text-align: center;
`

const Divider = styled.View`
  width: 100%;
  height: 1px;
  background-color: ${({ theme }) => theme.darkColors.dark3};
`

const ConfirmText = styled.Text`
  ${HeadingFive}
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.other.white};
  text-align: center;
`

const ActionsRow = styled.View`
  width: 100%;
  flex-direction: row;
  gap: 12px;
`

const PillButton = styled(Button)`
  min-width: undefined;
  flex: 1;
`
