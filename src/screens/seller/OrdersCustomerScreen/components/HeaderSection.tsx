import React from 'react'
import { View } from 'react-native'
import styles from '../style'
import { t } from 'i18next'
import AppText from '@components/basic/app_text'
import SelectAllCheckBox from './SelectAllCheckBox'

const StatusView = ({ ordersCount, status }: { ordersCount?: number; status: string }) => (
  <AppText
    fontSize={14}
    fontWeight="Bold"
    text={`${t('nav.offers')} ${status?.toLocaleLowerCase()} (${ordersCount ?? 0})`}
  />
)
const HeaderSection = ({
  status,
  itemCount,
  selectAll,
  onSelectAll,
}: {
  status: string
  itemCount?: number
  selectAll: boolean
  onSelectAll: () => void
}) => {
  const badgeText = (() => {
    switch (status) {
      case 'send':
        return t('seller_orders.send')
      case 'accepted':
        return t('seller_orders.accepted')
      case 'rejected':
        return t('seller_orders.rejected')
      case 'delivered':
        return t('seller_orders.delivered')
      case 'canceled':
        return t('seller_orders.canceled')
      case 'completed':
        return t('seller_orders.completed')
      case 'reviewed':
        return t('seller_orders.reviewed')
      default:
        return t('seller_orders.pending')
    }
  })()
  return (
    <View style={styles.headerSection}>
      <StatusView ordersCount={itemCount} status={badgeText} />
      <SelectAllCheckBox checked={selectAll} onSelectAll={onSelectAll} />
    </View>
  )
}

export default HeaderSection
