/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { ConfirmationBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import ConfirmOrderImg from '@assets/png/confirm.png'
import Toast from 'react-native-toast-message'
import { t } from 'i18next'
import { logError } from '@utils/firebase'
import CustomBottomSheet from '@components/CustomBottomSheet'

const ConfirmationBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  createOrderMutation,
  cartBottomSheetRef,
  createOrderIsLoading,
  selectedAddressId,
  refetch,
  toggleDrawer,
  setCheckedSellers,
  selectedOffers,
  setSelectedOffers,
}: ConfirmationBottomSheetProps) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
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
            paddingTop: 40,
          }}
        >
          <Image source={ConfirmOrderImg} />

          <Body.B20 text={t('modal.confirmation_title')} fontWeight={'Bold'} />
          <Body.B16
            text={t('modal.confirmation_label')}
            color={colors.drak}
            textAlign={'center'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('common.Confirmer')}
            loading={createOrderIsLoading}
            onPress={async () => {
              const IdsList = selectedOffers.map(({ deliveryMode, ...res }) => {
                return {
                  ...res,
                  deliveryType: res.deliveryType ?? 0,
                  amount: undefined,
                  deliveryPrice: res.deliveryPrice ?? 0,
                  price: undefined,
                }
              })

              try {
                await createOrderMutation({
                  IdsList,
                  addressId: selectedAddressId,
                }).unwrap()
                setSelectedOffers([])
                await refetch()
                setCheckedSellers({})
                bottomSheetRef?.current?.close()
                cartBottomSheetRef?.current?.snapToIndex(0)
                toggleDrawer?.(true)
              } catch (error) {
                logError(error)
                Toast.show({
                  visibilityTime: 4000,
                  text1: t('common.error'),
                  type: 'error',
                })
              }
            }}
          />

          <AppButton
            text={t('common.Cancel')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default ConfirmationBottomSheet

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
