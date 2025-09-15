/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { StyleSheet, View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { useRemoveOfferFromCartMutation } from '@services/redux/features/shoppingCart/shoppingCartApi'
import { RemoveBottomSheetProps } from '@Types/global.types'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const RemoveBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  productData,
  setSelectedOffers,
  setCheckedSellers,
}: RemoveBottomSheetProps) => {
  const [removeOfferFromCartMutation, { isLoading: removeOfferFromCartIsLoading }] =
    useRemoveOfferFromCartMutation()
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
          text={`${t('modal.remove_title')} ${productData?.title} ?`}
          color={colors.goodBlack}
          fontWeight={'Bold'}
          textAlign="center"
        />
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Body.B16
            text={`${t('modal.remove_label')} ?`}
            color={colors.black}
            textAlign={'center'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <AppButton
            text={t('cart.remove')}
            loading={removeOfferFromCartIsLoading}
            loadingColor={colors.notificationColor}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={async () => {
              productData &&
                (await removeOfferFromCartMutation({ id: productData?.id }).unwrap())
              if (productData?.checked) {
                setSelectedOffers((prevOffers) =>
                  prevOffers.filter((offer) => offer.offerId !== productData?.id)
                )
                setCheckedSellers({})
              }
              bottomSheetRef?.current?.close()
            }}
          />
          <PrimaryButton
            text={t('common.Cancel')}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default RemoveBottomSheet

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
