/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { CancelBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image } from 'react-native'
import ShoppingCartLogo from '@assets/png/cancel-cart.png'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const CancelBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  cancelUserOrderMutation,
  cancelOrderIsLoading,
  id,
}: CancelBottomSheetProps) => {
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
          text={t('modal.cancel_order')}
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
          <Image source={ShoppingCartLogo} style={{ width: 100, height: 100 }} />

          <Body.B16
            text={t('modal.cancel_order_label')}
            color={colors.black}
            textAlign={'center'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <AppButton
            loading={cancelOrderIsLoading}
            text={t('common.cancel_order')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={async () => {
              await cancelUserOrderMutation({ id })
              bottomSheetRef?.current?.close()
            }}
          />
          <PrimaryButton
            text={t('common.keep_order')}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default CancelBottomSheet

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.notificationColor,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.notificationColor,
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
