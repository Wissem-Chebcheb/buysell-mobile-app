/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { ConfirmBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image } from 'react-native'
import ShoppingCartLogo from '@assets/png/box1.png'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import { OrderDeliveyType } from '@Types/order.types'
import CustomBottomSheet from '@components/CustomBottomSheet'

const ConfirmBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  doneBottomSheetRef,
  completeOrderIsLoading,
  completeUserOrderMutation,
  orderDeliveryType,
  id,
}: ConfirmBottomSheetProps) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
        }}
      >
        <Body.B16
          text={
            orderDeliveryType === OrderDeliveyType.NONE
              ? t('seller_orders.confirm_received')
              : t('order.confirm_delivery')
          }
          color={colors.goodBlack}
          fontWeight={'Bold'}
        />
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 40,
          }}
        >
          <Image source={ShoppingCartLogo} />

          <Body.B16
            text={t('order.confimation_desc')}
            color={colors.black}
            textAlign={'center'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <AppButton
            text={t('order.confirmation_reject')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
          <PrimaryButton
            loading={completeOrderIsLoading}
            disabled={completeOrderIsLoading}
            text={t('order.confirmation_validate')}
            onPress={async () => {
              await completeUserOrderMutation({ id })
              bottomSheetRef?.current?.close()
              doneBottomSheetRef?.current?.snapToIndex(0)
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default ConfirmBottomSheet

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.primary,
  },

  bottomSheetContainer: {
    flex: 1,
    gap: 30,
    width: '100%',
  },
  gap20: {
    gap: 20,
  },
  gap10: {
    gap: 10,
  },
})
