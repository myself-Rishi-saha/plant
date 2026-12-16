import * as Styled from './EReceipt.styles'

import { Alert, Clipboard, Share, TouchableWithoutFeedback } from 'react-native'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { Rect, Svg } from 'react-native-svg'

import { HeaderActions } from 'src/components/Elements/HeaderActions'
import { StackScreenProps } from '@react-navigation/stack'
import { WalletStackParamList } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { theme } from 'src/styles/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const BARCODE_WIDTHS = [
  4, 2, 1, 3, 2, 5, 1, 2, 3, 1, 4, 2, 2, 1, 5, 2, 1, 3, 2, 4, 1, 2, 3, 2, 1, 4,
  2, 1, 3, 2, 5, 1, 2, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3,
]

export const EReceipt = ({
  navigation,
  route,
}: StackScreenProps<WalletStackParamList, 'EReceipt'>) => {
  const insets = useSafeAreaInsets()
  const { receipt } = route.params
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderActions
          showMore
          onMorePress={() => setMenuOpen((prev) => !prev)}
        />
      ),
    })
  }, [navigation])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const barcodeBars = useMemo(() => {
    const bars: { x: number; width: number }[] = []
    let x = 0
    const seed = receipt.transactionId.charCodeAt(receipt.transactionId.length - 1) || 7
    BARCODE_WIDTHS.forEach((w, idx) => {
      const barWidth = ((w + (idx % 2 === 0 ? seed % 2 : 0)) % 4) + 1.5
      bars.push({ x, width: barWidth })
      x += barWidth + ((idx % 3) + 2)
    })
    return { bars, totalWidth: x }
  }, [receipt.transactionId])

  const handleCopyTransactionId = () => {
    try {
      Clipboard?.setString?.(receipt.transactionId)
    } catch {
      // Clipboard may be unavailable in some environments; inline feedback still triggers
    }
    setCopied(true)
  }

  const handleShare = async () => {
    setMenuOpen(false)
    try {
      await Share.share({
        message: [
          `Planton E-Receipt`,
          `Item: ${receipt.title}`,
          `Amount: ₹${receipt.amount.toLocaleString('en-IN')}`,
          receipt.promoDiscount
            ? `Promo: - ₹${receipt.promoDiscount.toLocaleString('en-IN')}`
            : null,
          `Total: ₹${receipt.total.toLocaleString('en-IN')}`,
          `Payment: ${receipt.paymentMethod}`,
          `Date: ${receipt.date}`,
          `Transaction ID: ${receipt.transactionId}`,
          `Status: ${receipt.status}`,
        ]
          .filter(Boolean)
          .join('\n'),
      })
    } catch {
      // User dismissed share sheet
    }
  }

  const handleDownload = () => {
    setMenuOpen(false)
    Alert.alert(
      'E-Receipt Downloaded',
      `Planton receipt ${receipt.transactionId} has been saved.`
    )
  }

  const handlePrint = () => {
    setMenuOpen(false)
    Alert.alert(
      'Print E-Receipt',
      `Preparing Planton receipt ${receipt.transactionId} for printing.`
    )
  }

  const firstItemImage = receipt.items?.[0]?.image

  return (
    <Styled.Root>
      <Styled.ScrollContent
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 24 + insets.bottom,
          gap: 20,
        }}
      >
        <Styled.BarcodeContainer>
          <Svg
            width="100%"
            height={72}
            viewBox={`0 0 ${barcodeBars.totalWidth} 72`}
            preserveAspectRatio="xMidYMid meet"
          >
            {barcodeBars.bars.map((bar, index) => (
              <Rect
                key={index}
                x={bar.x}
                y={0}
                width={bar.width}
                height={72}
                fill={theme.other.white}
              />
            ))}
          </Svg>
          <Styled.BarcodeDigits>{receipt.barcodeDigits}</Styled.BarcodeDigits>
        </Styled.BarcodeContainer>

        <Styled.ItemCard>
          {firstItemImage ? (
            <Styled.ItemImage source={{ uri: firstItemImage }} />
          ) : (
            <Styled.ItemIconBadge>
              <MaterialCommunityIcons
                name={receipt.category === 'Top Ups' ? 'wallet' : 'sprout'}
                size={26}
                color={theme.other.white}
              />
            </Styled.ItemIconBadge>
          )}
          <Styled.ItemInfo>
            <Styled.ItemTitle numberOfLines={1}>
              {receipt.title}
            </Styled.ItemTitle>
            {receipt.subtitle ? (
              <Styled.ItemSubtitle>{receipt.subtitle}</Styled.ItemSubtitle>
            ) : null}
          </Styled.ItemInfo>
        </Styled.ItemCard>

        <Styled.Card>
          <Styled.Row>
            <Styled.RowLabel>Amount</Styled.RowLabel>
            <Styled.RowValue>
              ₹{receipt.amount.toLocaleString('en-IN')}
            </Styled.RowValue>
          </Styled.Row>
          {(receipt.category === 'Orders' ||
            (receipt.promoDiscount ?? 0) > 0) && (
            <Styled.Row>
              <Styled.RowLabel>Promo</Styled.RowLabel>
              <Styled.PromoValue>
                - ₹{(receipt.promoDiscount ?? 0).toLocaleString('en-IN')}
              </Styled.PromoValue>
            </Styled.Row>
          )}
          <Styled.Divider />
          <Styled.Row>
            <Styled.RowLabel>Total</Styled.RowLabel>
            <Styled.RowValue>
              ₹{receipt.total.toLocaleString('en-IN')}
            </Styled.RowValue>
          </Styled.Row>
        </Styled.Card>

        <Styled.Card>
          <Styled.Row>
            <Styled.RowLabel>Payment Methods</Styled.RowLabel>
            <Styled.RowValue>{receipt.paymentMethod}</Styled.RowValue>
          </Styled.Row>
          <Styled.Row>
            <Styled.RowLabel>Date</Styled.RowLabel>
            <Styled.RowValue>{receipt.date}</Styled.RowValue>
          </Styled.Row>
          <Styled.Row>
            <Styled.RowLabel>Transaction ID</Styled.RowLabel>
            <Styled.CopyRow onPress={handleCopyTransactionId}>
              {copied && (
                <Styled.CopiedPill>
                  <Styled.CopiedText>Copied</Styled.CopiedText>
                </Styled.CopiedPill>
              )}
              <Styled.RowValue>{receipt.transactionId}</Styled.RowValue>
              <Ionicons
                name={copied ? 'checkmark-circle' : 'copy-outline'}
                size={18}
                color={theme.primary[500]}
              />
            </Styled.CopyRow>
          </Styled.Row>
          <Styled.Row>
            <Styled.RowLabel>Status</Styled.RowLabel>
            <Styled.StatusBadge>
              <Styled.StatusText>{receipt.status}</Styled.StatusText>
            </Styled.StatusBadge>
          </Styled.Row>
        </Styled.Card>

        <Styled.Card>
          <Styled.Row>
            <Styled.RowLabel>Category</Styled.RowLabel>
            <Styled.CategoryValueRow>
              <Styled.RowValue>{receipt.category}</Styled.RowValue>
              <Ionicons
                name="chevron-down"
                size={18}
                color={theme.other.white}
              />
            </Styled.CategoryValueRow>
          </Styled.Row>
        </Styled.Card>
      </Styled.ScrollContent>

      {menuOpen && (
        <TouchableWithoutFeedback onPress={() => setMenuOpen(false)}>
          <Styled.PopoverOverlay>
            <TouchableWithoutFeedback>
              <Styled.PopoverMenu>
                <Styled.PopoverItem onPress={handleShare}>
                  <Ionicons
                    name="paper-plane-outline"
                    size={18}
                    color={theme.other.white}
                  />
                  <Styled.PopoverItemText>
                    Share E-Receipt
                  </Styled.PopoverItemText>
                </Styled.PopoverItem>
                <Styled.Divider />
                <Styled.PopoverItem onPress={handleDownload}>
                  <Ionicons
                    name="download-outline"
                    size={18}
                    color={theme.other.white}
                  />
                  <Styled.PopoverItemText>
                    Download E-Receipt
                  </Styled.PopoverItemText>
                </Styled.PopoverItem>
                <Styled.Divider />
                <Styled.PopoverItem onPress={handlePrint}>
                  <Ionicons
                    name="print-outline"
                    size={18}
                    color={theme.other.white}
                  />
                  <Styled.PopoverItemText>Print</Styled.PopoverItemText>
                </Styled.PopoverItem>
              </Styled.PopoverMenu>
            </TouchableWithoutFeedback>
          </Styled.PopoverOverlay>
        </TouchableWithoutFeedback>
      )}
    </Styled.Root>
  )
}
