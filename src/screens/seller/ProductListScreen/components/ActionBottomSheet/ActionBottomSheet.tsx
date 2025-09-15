import React from 'react'
import { View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { ActionBottomSheetProps } from '@Types/global.types'
import styles from './style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { useRemoveProductMutation } from '@services/redux/features/product/productApi'
import renderBackdrop from '@utils/bottomSheet'
import { sellerTransactions } from '@utils/constants'
import Toast from 'react-native-toast-message'
import { logError } from '@utils/firebase'

const ActionBottomSheet = ({
  bottomSheetRef,
  handleSheetChanges,
  snapPoints,
  selectedProductId,
  navigation,
  status,
  statusOffer,
  t,
}: ActionBottomSheetProps) => {
  const [removeProductMutation, { isLoading: removeProductIsLoading }] =
    useRemoveProductMutation()
  const handleRemoveProduct = async () => {
    // if (!sellerTransactions.includes(status ?? '')) {
    //   Toast.show({
    //     type: 'error',
    //     text1: t('seller_offers.denied_transactions'),
    //     visibilityTime: 1000,
    //   })
    //   return
    // }
    try {
      const result = await removeProductMutation({ id: selectedProductId }).unwrap()
      navigation?.goBack()
      bottomSheetRef?.current?.close()
    } catch (error) {
      if (error?.originalStatus === 200) {
        bottomSheetRef?.current?.close()
        navigation?.goBack()
        Toast.show({
          text1: 'Votre offre a ete supprimer !',
          type: 'success',
          visibilityTime: 4000,
        })
        return
      }
      const msg = statusOffer === 'draft' ? t('common.error') : t('product.delete_msg')
      logError(error)
      Toast.show({
        type: 'error',
        text1: msg,
        visibilityTime: 4000,
      })
    }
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
        <View style={[styles.gap20, { paddingHorizontal: 10 }]}>
          <Body.B20
            text={t('seller_offers.remove_this_offer')}
            fontWeight={'Bold'}
            textAlign="center"
          />
          <Body.B16 text={t('seller_offers.remove_msg')} textAlign="center" />
        </View>
        <View style={styles.bottomSheetContent}>
          <AppButton
            disabled={removeProductIsLoading}
            loading={removeProductIsLoading}
            onPress={async () => handleRemoveProduct()}
            text={t('seller_offers.remove')}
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

export default ActionBottomSheet
