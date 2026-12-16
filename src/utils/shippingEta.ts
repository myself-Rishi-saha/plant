/**
 * Format shipping arrival ETA safely whether the DB stores day offsets ("3-5")
 * or a preformatted string ("Est. Arrival, Dec 20-23").
 */
export const formatShippingEta = (eta?: string | null): string => {
  const raw = (eta || '').trim()
  if (!raw) return 'Estimated Arrival, 3-5 days'

  const offsetMatch = raw.match(/^(\d+)\s*-\s*(\d+)$/)
  if (offsetMatch) {
    const startOffset = Number(offsetMatch[1])
    const endOffset = Number(offsetMatch[2])
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + startOffset)
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + endOffset)

    const startMonth = startDate.toLocaleString('en-US', { month: 'short' })
    const endMonth = endDate.toLocaleString('en-US', { month: 'short' })

    if (startMonth === endMonth) {
      return `Est. Arrival, ${startMonth} ${startDate.getDate()}-${endDate.getDate()}`
    }
    return `Est. Arrival, ${startMonth} ${startDate.getDate()} - ${endMonth} ${endDate.getDate()}`
  }

  return raw
}
