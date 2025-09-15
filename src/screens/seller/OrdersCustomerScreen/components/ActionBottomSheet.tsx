import BottomSheet from '@gorhom/bottom-sheet'
import React, { RefObject, useMemo } from 'react'
import { View } from 'react-native'
import styles from '../style'
import Body from '@components/Text/Body'
import { t } from 'i18next'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import ConfirmationMessage, { ActionProps } from './ConfirmationMessage'
import CustomBottomSheet from '@components/CustomBottomSheet'

const typeOrder = (status: string): ActionProps => {
  switch (status) {
    case 'send':
      return 'delivred'
    case 'accepted':
      return 'send'
    default:
      return 'accepeted'
  }
}
const ActionBottomSheet = ({
  bottomSheetRef,
  ordersSelected,
  statusOrder,
  isLoading,
  actionOrders,
  onDelivery,
  actionOnDelivery,
}: {
  bottomSheetRef: RefObject<BottomSheet>
  ordersSelected: number
  statusOrder: string
  isLoading: boolean
  actionOrders: any
  onDelivery: boolean
  actionOnDelivery: () => void
}) => {
  const snap = useMemo(() => ['35%'], [])

  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} style={{ flex: 1 }} snapPoints={snap}>
      <View style={styles.rejectSection}>
        <Body.B18 fontWeight="Bold" text={t('common.accept_action')} />
        <ConfirmationMessage
          onDelivery={onDelivery}
          ordersSelected={ordersSelected}
          type={typeOrder(statusOrder)}
        />
        <View style={styles.bottomButtons}>
          <AppButton
            onPress={() => {
              actionOnDelivery()
              bottomSheetRef.current?.close()
            }}
            text={t('common.Cancel')}
            textStyle={{ color: colors.mainColor }}
            style={{ borderWidth: 1, borderColor: colors.mainColor }}
          />
          <PrimaryButton
            loading={isLoading}
            onPress={async () => await actionOrders()}
            text={t('common.Confirmer')}
            style={{ backgroundColor: colors.mainColor, width: '100%' }}
            textStyle={{ textAlign: 'center' }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default ActionBottomSheet
