import colors from '@config/colors'
import { t } from 'i18next'
import React from 'react'
import { Text, StyleSheet } from 'react-native'
import { boolean } from 'yup'

export type ActionProps = 'rejected' | 'accepeted' | 'send' | 'delivred'
const action = (type: ActionProps, onDelivery: boolean): { label: string; color: string } => {
  switch (type) {
    case 'accepeted':
      if (onDelivery) {
        return {
          label: t('seller_orders.delivered_order'),
          color: colors.mainColor,
        }
      }
      return {
        label: t('common.accept'),
        color: colors.mainColor,
      }
    case 'send':
      return {
        label: t('common.send'),
        color: colors.purpleColor,
      }
    case 'delivred':
      return {
        label: t('common.deliver'),
        color: colors.goodGreen,
      }

    default:
      return {
        label: t('common.refuse'),
        color: colors.notificationColor,
      }
  }
}
interface ConfirmationMessageProps {
  ordersSelected: number
  type: ActionProps
  onDelivery: boolean
}
export default function ConfirmationMessage({
  ordersSelected,
  type,
  onDelivery,
}: Readonly<ConfirmationMessageProps>) {
  const { label, color } = action(type, onDelivery)
  return (
    <Text style={styles.message}>
      {t('order.reject_desc')}
      <Text style={{ fontWeight: 'bold', color: color }}>{` ${label.toLowerCase()} `}</Text>
      {ordersSelected < 10 ? '0' + ordersSelected : ordersSelected}{' '}
      {[1, 0].includes(ordersSelected) ? t('common.order') : t('common.orders')}
    </Text>
  )
}

const styles = StyleSheet.create({
  message: {
    color: colors.goodBlack,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 25,
  },
  refuser: {
    color: colors.notificationColor,
    fontWeight: 'bold',
  },
})
