/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { CartBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image } from 'react-native'
import ShoppingCartLogo from '@assets/png/shopping-cart.png'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const CartBottomSheet = ({ bottomSheetRef, snapPoints, navigation }: CartBottomSheetProps) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 20,
        }}
      >
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 20,
          }}
        >
          <Image source={ShoppingCartLogo} />

          <Body.B20 text={t('modal.cart_title1')} fontWeight={'Bold'} />
          <Body.B16 text={t('modal.cart_title')} color={colors.drak} textAlign={'center'} />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <AppButton
            text={t('modal.cart_button1')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={() => {
              navigation.navigate('Home')
              bottomSheetRef?.current?.close()
            }}
          />
          <PrimaryButton
            text={t('modal.cart_button2')}
            onPress={() => {
              navigation.navigate('Orders')
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default CartBottomSheet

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
