import { EReceiptData } from 'src/navigators/WalletNavigator/WalletNavigator.types'
import { TransactionType } from 'src/types/transactions'
import { formatTransactionDate } from 'src/components/Elements/Transaction'

/**
 * Builds E-Receipt display data from a wallet/order transaction record.
 */
export const buildReceiptFromTransaction = (
  item: TransactionType
): EReceiptData => {
  const isTopUp = item.type === 'Top Ups'
  const idStr = String(item.id).padStart(6, '0')
  return {
    id: item.id,
    transactionId: `PTN${String(item.id).padStart(8, '0')}`,
    barcodeDigits: `${idStr}   ${String(Number(item.id) * 7 + 837279).slice(0, 6)}`,
    title:
      item.name === 'Order'
        ? `Order #${item.id}`
        : item.name || 'Planton Transaction',
    subtitle: isTopUp ? 'Planton E-Wallet Top Up' : 'Qty = 1',
    amount: item.amount,
    promoDiscount: 0,
    total: item.amount,
    paymentMethod: isTopUp ? 'UPI / Card' : 'My E-Wallet',
    date: formatTransactionDate(item.created_at),
    status: 'Paid',
    category: isTopUp ? 'Top Ups' : 'Orders',
  }
}
