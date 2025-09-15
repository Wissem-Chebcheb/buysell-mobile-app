/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { View, StyleSheet, Alert } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { ContactBottomSheetProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { Controller, useForm } from 'react-hook-form'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { Mail, Phone } from 'lucide-react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { useInviteManagerMutation } from '@services/redux/features/enterprise/enterpriseApi'
import renderBackdrop from '@utils/bottomSheet'
import { t } from 'i18next'
import { logError } from '@utils/firebase'
import CustomBottomSheet from '@components/CustomBottomSheet'

const AddAdminBottomSheet = ({ bottomSheetRef, snapPoints }: ContactBottomSheetProps) => {
  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({})

  const phoneNumberValue = watch('phoneNumber', '')
  const emailValue = watch('email', '')
  const [inviteManager, { isLoading: inviteManagerLoading }] = useInviteManagerMutation()

  const onSubmit = async (data: any) => {
    const phoneNumber = data?.phoneNumber ? `+213${data.phoneNumber}` : ''
    try {
      const result = await inviteManager({ phoneNumber: phoneNumber, email: data.email })
      if (result) {
        bottomSheetRef?.current?.close()
        reset()
      }
    } catch (error) {
      logError(error)
      Alert.alert('Erreur')
    }
  }

  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View style={styles.bottomSheetContainer}>
        <View style={styles.gap10}>
          <View style={styles.gap20}>
            <Body.B16 text={t('common.add_admin')} fontWeight={'Bold'} textAlign="center" />
          </View>
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
        </View>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={{ flex: 1, justifyContent: 'space-between', gap: 10 }}>
            <View
              style={{ flex: 1, paddingHorizontal: 16, gap: 10, justifyContent: 'center' }}
            >
              <Controller
                control={control}
                render={({ field: { onChange, value } }) => (
                  <AppTextInput
                    icon={<Phone size={20} color={colors.disabled} />}
                    containerStyle={
                      errors?.title ? { borderColor: colors.notificationColor } : {}
                    }
                    onChangeText={(value) => onChange(value)}
                    value={value}
                    inputProps={{
                      placeholder: t('common.phone_number'),
                      placeholderTextColor: colors.goodBlack,
                    }}
                  />
                )}
                name="phoneNumber"
                rules={{ required: false }}
              />
              <Controller
                control={control}
                render={({ field: { onChange, value } }) => (
                  <AppTextInput
                    icon={<Mail size={20} color={colors.disabled} />}
                    containerStyle={
                      errors?.title ? { borderColor: colors.notificationColor } : {}
                    }
                    onChangeText={(value) => onChange(value)}
                    value={value}
                    inputProps={{
                      placeholder: 'Email',
                      placeholderTextColor: colors.goodBlack,
                    }}
                  />
                )}
                name="email"
                rules={{ required: false }}
              />
            </View>
            <View
              style={{
                justifyContent: 'space-between',
                paddingHorizontal: 23,
                marginBottom: 10,
                width: '100%',
                gap: 10,
              }}
            >
              <PrimaryButton
                text={t('common.invite')}
                loading={inviteManagerLoading}
                onPress={handleSubmit(onSubmit)}
                disabled={!phoneNumberValue && !emailValue}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </CustomBottomSheet>
  )
}

export default AddAdminBottomSheet

const styles = StyleSheet.create({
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
