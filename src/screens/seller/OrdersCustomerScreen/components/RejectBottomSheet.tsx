import BottomSheet from '@gorhom/bottom-sheet'
import renderBackdrop from '@utils/bottomSheet'
import React, { RefObject } from 'react'
import { View, ScrollView } from 'react-native'
import styles from '../style'
import Body from '@components/Text/Body'
import { t } from 'i18next'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { Controller, useForm } from 'react-hook-form'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import ConfirmationMessage from './ConfirmationMessage'
import CustomBottomSheet from '@components/CustomBottomSheet'

const RejectBottomSheet = ({
  bottomSheetRef,
  ordersSelected,
  handleReject,
  isLoading,
}: {
  bottomSheetRef: RefObject<BottomSheet>
  ordersSelected: number
  handleReject: any
  isLoading: boolean
}) => {
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm({})

  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      style={{ flex: 1 }}
      snapPoints={['55%']}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="never">
        <View style={styles.rejectSection}>
          <Body.B18 fontWeight="Bold" text={'Confirmez votre action de groupe !'} />
          <ConfirmationMessage ordersSelected={ordersSelected} type="rejected" />

          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                textAlignVertical="top"
                containerStyle={
                  errors?.reason ? { borderColor: colors.notificationColor } : {}
                }
                onChangeText={(value) => onChange(value)}
                value={value?.trimStart()}
                multiline={true}
                numberOfLines={5}
                inputProps={{
                  onBlur: () => {
                    setValue('reason', value?.trimEnd())
                  },
                  placeholder: t('placeholders.reject'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            )}
            name="reason"
            rules={{ required: true }}
          />
          <View style={styles.bottomButtons}>
            <AppButton
              text={t('common.Cancel')}
              onPress={() => bottomSheetRef.current?.close()}
              textStyle={{ color: colors.mainColor }}
              style={{ borderWidth: 1, borderColor: colors.mainColor }}
            />
            <PrimaryButton
              loading={isLoading}
              onPress={handleSubmit(handleReject)}
              text={t('common.Confirmer')}
              style={{ backgroundColor: colors.notificationColor, width: '100%' }}
              textStyle={{ textAlign: 'center' }}
            />
          </View>
        </View>
      </ScrollView>
    </CustomBottomSheet>
  )
}

export default RejectBottomSheet
