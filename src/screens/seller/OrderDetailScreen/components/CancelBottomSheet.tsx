/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import { RejectBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import renderBackdrop from '@utils/bottomSheet'
import { Controller, useForm } from 'react-hook-form'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { ScrollView } from 'react-native-gesture-handler'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const CancelBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  rejectOrderMutation,
  rejectOrderIsLoading,
  sellerId,
  id,
}: RejectBottomSheetProps) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({})

  const onSubmit = async (data: any) => {
    await rejectOrderMutation({ orderId: id, sellerId: sellerId, reason: data.reason })
    bottomSheetRef?.current?.close()
  }

  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingBottom: 20,
            paddingTop: 10,
            gap: 10,
          }}
        >
          <Body.B20 text={t('seller_orders.reject_cmd')} fontWeight={'Bold'} />
          <View
            style={{
              gap: 15,
              justifyContent: 'center',
              alignItems: 'center',

              width: '100%',
            }}
          >
            <View
              style={{
                flex: 1,
                height: '100%',
                justifyContent: 'flex-end',
                gap: 15,
                alignContent: 'center',
              }}
            >
              <Body.B16 text={t('common.reason')} color={colors.black} textAlign={'center'} />

              <Controller
                control={control}
                render={({ field: { onChange, value } }) => (
                  <AppTextInput
                    textAlignVertical="top"
                    containerStyle={
                      errors?.reason ? { borderColor: colors.notificationColor } : {}
                    }
                    onChangeText={(value) => onChange(value)}
                    value={value}
                    multiline={true}
                    numberOfLines={5}
                    inputProps={{
                      placeholder: t('placeholders.reject'),
                      placeholderTextColor: colors.goodBlack,
                    }}
                  />
                )}
                name="reason"
                rules={{ required: true }}
              />
            </View>
          </View>
          <View style={{ width: '100%', gap: 15 }}>
            <AppButton
              loading={rejectOrderIsLoading}
              text={t('seller_orders.reject_cmd')}
              style={styles.backButton}
              textStyle={styles.backButtonText}
              onPress={handleSubmit(onSubmit)}
            />
            <PrimaryButton
              text={t('common.Cancel')}
              onPress={() => {
                bottomSheetRef?.current?.close()
              }}
            />
          </View>
        </View>
      </ScrollView>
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
