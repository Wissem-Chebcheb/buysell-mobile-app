/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { ContactBottomSheetProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { Controller, useForm } from 'react-hook-form'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { Camera, Trash2 } from 'lucide-react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { Asset, launchImageLibrary } from 'react-native-image-picker'
import { useCreateReclamationReportMutation } from '@services/redux/features/reclamationReport/reclamationReportApi'
import { t } from 'i18next'
import { isFileTooLarge } from '@utils/general'
import CustomBottomSheet from '@components/CustomBottomSheet'

const ContactBottomSheet = ({ bottomSheetRef, snapPoints }: ContactBottomSheetProps) => {
  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({})

  const [assets, setAssets] = useState<any[]>([])
  const [, setIsOpen] = useState(false)
  const descriptionValue = watch('description', '')
  const [createReclamationReportMutation, { isLoading: createReclamationReportIsLoading }] =
    useCreateReclamationReportMutation()
  const onSubmit = async (data: any) => {
    const formData = new FormData()
    formData.append('title', 'contact')
    formData.append('type', 'contact')
    data.description && formData.append('content', data.description)
    assets.forEach((asset) => {
      formData.append('images', {
        name: asset.fileName,
        type: asset.type,
        uri: asset.uri,
      } as any)
    })

    const result = await createReclamationReportMutation(formData).unwrap()

    if (result) {
      bottomSheetRef?.current?.close()
      setAssets([])
      reset()
    }
  }

  const selectImage = () => {
    launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel) {
        const tooLarge = isFileTooLarge(response)
        if (tooLarge) return
        setAssets(assets?.concat(response.assets))
        setIsOpen(false)
      }
    })
  }

  const removeImage = (assets: Asset[], indexToRemove: number) => {
    const newAssets = [...assets]
    if (indexToRemove >= 0 && indexToRemove < newAssets.length) {
      newAssets.splice(indexToRemove, 1)
    }
    setAssets(newAssets)
  }

  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View style={styles.bottomSheetContainer}>
        <View style={styles.gap10}>
          <View style={styles.gap20}>
            <Body.B16 text={'Contact rapide'} fontWeight={'Bold'} textAlign="center" />
          </View>
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
        </View>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={{ flex: 1, justifyContent: 'space-between', gap: 10 }}>
            <Body.B16 text={t('modal.contact_title')} textAlign="center" />
            <View style={{ paddingHorizontal: 16, gap: 10, alignItems: 'flex-start' }}>
              <Controller
                control={control}
                render={({ field: { onChange, value } }) => (
                  <AppTextInput
                    textAlignVertical="top"
                    containerStyle={
                      errors?.description ? { borderColor: colors.notificationColor } : {}
                    }
                    onChangeText={(value) => onChange(value)}
                    value={value}
                    multiline={true}
                    numberOfLines={5}
                    inputProps={{
                      placeholder: t('modal.contact_input1'),
                      placeholderTextColor: colors.goodBlack,
                    }}
                  />
                )}
                name="description"
                rules={{ required: false }}
              />
              <View style={{ flexDirection: 'row', gap: 5 }}>
                {assets?.map((value: Asset, index: number) => (
                  <View
                    key={index}
                    style={{
                      borderRadius: 50,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 72,
                      backgroundColor: colors.white,
                      width: 72,
                      borderColor: colors.inputPlaceHolder,
                    }}
                  >
                    <Image
                      src={value.uri}
                      style={{ flex: 1, width: '100%', height: 'auto', borderRadius: 50 }}
                    />
                    <TouchableOpacity
                      onPress={() => removeImage(assets, index)}
                      style={{
                        backgroundColor: colors.notificationColor,
                        position: 'absolute',
                        top: -4,
                        right: -5,
                        borderRadius: 20,
                        padding: 5,
                      }}
                    >
                      <Trash2 color={colors.white} size={18} />
                    </TouchableOpacity>
                  </View>
                ))}
                {assets.length < 5 && (
                  <TouchableOpacity
                    style={{
                      backgroundColor: colors.white,
                      borderColor: colors.dividerColor,
                      borderWidth: 1,
                      borderRadius: 50,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 72,
                      width: 72,
                    }}
                    onPress={() => selectImage()}
                  >
                    <Camera color={colors.dividerColor} size={32} />
                  </TouchableOpacity>
                )}
              </View>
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
                text={t('common.submit')}
                loading={createReclamationReportIsLoading}
                onPress={handleSubmit(onSubmit)}
                disabled={!descriptionValue}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </CustomBottomSheet>
  )
}

export default ContactBottomSheet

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
