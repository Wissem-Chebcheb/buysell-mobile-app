import React from 'react'
import { View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { StatusBottomSheetProps } from '@Types/global.types'
import styles from './style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { useDisableProductMutation } from '@services/redux/features/product/productApi'
import renderBackdrop from '@utils/bottomSheet'
import { sellerTransactions } from '@utils/constants'
import Toast from 'react-native-toast-message'

const StatusBottomSheet = ({
  bottomSheetRef,
  handleSheetChanges,
  snapPoints,
  selectedProductId,
  setIsDisabled,
  t,
  status,
}: StatusBottomSheetProps) => {
  const [disableProductMutation, { isLoading: disableProductIsLoading }] =
    useDisableProductMutation()
  const handleDisable = async () => {
    if (!sellerTransactions.includes(status ?? '')) {
      Toast.show({
        type: 'error',
        text1: t('seller_offers.denied_transactions'),
        visibilityTime: 4000,
      })
      return
    }
    await disableProductMutation({ id: selectedProductId }).unwrap()
    setIsDisabled?.(false)
    bottomSheetRef?.current?.close()
  }
  return (
    <BottomSheet
      backdropComponent={renderBackdrop}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustPan"
      ref={bottomSheetRef}
      index={-1}
      onChange={handleSheetChanges}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View style={styles.bottomSheetMain}>
        <View style={[styles.gap20, { paddingHorizontal: 20 }]}>
          <Body.B20
            text={t('seller_offers.disable_this_offer')}
            fontWeight={'Bold'}
            textAlign="center"
          />
          <Body.B16 text={t('seller_offers.disable_msg')} textAlign="center" />
        </View>
        <View style={styles.bottomSheetContent}>
          <AppButton
            disabled={disableProductIsLoading}
            onPress={async () => handleDisable()}
            text={t('seller_offers.disactivate')}
            style={{
              backgroundColor: colors.white,
              borderColor: colors.notificationColor,
              borderWidth: 1,
            }}
            textStyle={{ color: colors.notificationColor }}
          />
          <PrimaryButton
            text={t('common.Cancel')}
            onPress={() => bottomSheetRef?.current?.close()}
          />
        </View>
      </View>
    </BottomSheet>
  )
}

export default StatusBottomSheet
