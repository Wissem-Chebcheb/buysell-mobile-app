import AppTextInput from '@components/basic/inputs/app_text_input'
import { MapPin } from 'lucide-react-native'
import React, { useEffect } from 'react'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  View,
  ScrollView,
  Platform,
} from 'react-native'
import styles from './style'
import colors from '@config/colors'
import { t } from 'i18next'
import PhoneNumberInput from '@components/basic/inputs/phone_number_input'
import useAddressMutationScreenPresenter from './AddressMutationScreen.presenter'
import { WilayasRes, CommunesRes } from '@Types/wilaya.types'
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import i18n from '@i18n/i18n.config'

interface AddressMutationScreenProps {
  navigation: any
  route: any
}
type AddressMutationScreenType = Readonly<AddressMutationScreenProps>
export default function AddressMutationScreen({
  navigation,
  route,
}: AddressMutationScreenType) {
  const addressId = route.params?.addressId
  const {
    loadingMutation,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    communesData,
    wilayaDropdownRef,
    communeDropdownRef,
    selectedWilaya,
    selectedCommune,
    setSelectedWilaya,
    setSelectedCommune,
    handleSubmit,
    existingAddressIsLoading,
  } = useAddressMutationScreenPresenter({ navigation, addressId })

  useEffect(() => {
    if (wilayasData && values.wilayaId) {
      const wilaya = wilayasData.find((w: any) => w.id === values.wilayaId)
      if (wilaya) setSelectedWilaya(wilaya)
    }
  }, [wilayasData, values.wilayaId])

  useEffect(() => {
    if (communesData && values.communeId) {
      const commune = communesData.find((c: any) => c.id === values.communeId)
      if (commune) setSelectedCommune(commune)
    }
  }, [communesData, values.communeId])

  // const disabled = !isValid || !dirty
  const isLangAr = i18n.language === 'ar'
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.AddressMutationScreen}
    >
      <ScrollView style={{ flex: 1 }}>
        {existingAddressIsLoading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : (
          <View style={styles.inputsContainer}>
            {wilayasIsLoading ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              wilayasIsSuccess &&
              wilayasData && (
                <>
                  <AppDropDownSelect
                    ref={wilayaDropdownRef}
                    data={wilayasData}
                    onSelect={(selectedItem: WilayasRes) => {
                      handleChange('wilayaId')(selectedItem.id)
                      setSelectedWilaya(selectedItem)
                      setSelectedCommune(null) // Reset commune when wilaya changes
                      handleChange('communeId')('') // Clear communeId value
                    }}
                    buttonTextAfterSelection={(selectedItem: WilayasRes) => {
                      return isLangAr ? selectedItem.nameAr : selectedItem.name
                    }}
                    rowTextForSelection={(item: WilayasRes) => {
                      return isLangAr ? item.nameAr : item.name
                    }}
                    renderCustomizedButtonChild={(_selectedItem, _index) => {
                      let wilayaLabel = t('common.wilaya')

                      if (selectedWilaya) {
                        wilayaLabel = isLangAr ? selectedWilaya.nameAr : selectedWilaya.name
                      }

                      return (
                        <AppButton
                          text={wilayaLabel}
                          style={{
                            ...styles.dropdownCustomButtonStyle,
                          }}
                          textStyle={styles.dropdownCustomButtonTextStyle}
                          onPress={() => {
                            wilayaDropdownRef.current?.openDropdown()
                          }}
                          icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                        />
                      )
                    }}
                  />
                  <AppDropDownSelect
                    ref={communeDropdownRef}
                    data={communesData ?? []}
                    onSelect={(selectedItem: CommunesRes) => {
                      handleChange('communeId')(selectedItem.id)
                      setSelectedCommune(selectedItem)
                    }}
                    buttonTextAfterSelection={(selectedItem: CommunesRes) => {
                      return isLangAr ? selectedItem.nameAr : selectedItem.name
                    }}
                    rowTextForSelection={(item: CommunesRes) => {
                      return isLangAr ? item.nameAr : item.name
                    }}
                    renderCustomizedButtonChild={(_selectedItem: CommunesRes, _index) => {
                      let communeLabel = t('common.city')
                      if (selectedCommune) {
                        communeLabel = isLangAr ? selectedCommune.nameAr : selectedCommune.name
                      }
                      return (
                        <AppButton
                          text={communeLabel}
                          style={{
                            ...styles.dropdownCustomButtonStyle,
                          }}
                          textStyle={styles.dropdownCustomButtonTextStyle}
                          onPress={() => {
                            communeDropdownRef.current?.openDropdown()
                          }}
                          icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                        />
                      )
                    }}
                  />
                </>
              )
            )}
            <AppTextInput
              icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
              inputProps={{
                onChangeText: handleChange('fullAddress'),
                onBlur: handleBlur('fullAddress'),
                value: values.fullAddress,
                placeholder: t('placeholders.address'),
                placeholderTextColor: colors.goodBlack,
              }}
              inputStyle={styles.inputText}
              error={
                errors.fullAddress && touched.fullAddress ? errors.fullAddress : undefined
              }
            />
            <PhoneNumberInput
              editable={true}
              inputProps={{
                placeholder: t('common.phone_number_placeholder'),
                keyboardType: 'phone-pad',
                maxLength: 10,

                onChangeText: handleChange('phoneNumber'),
                onBlur: handleBlur('phoneNumber'),
                value: values.phoneNumber,
                placeholderTextColor: colors.goodBlack,
              }}
              error={
                errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber : undefined
              }
            />
          </View>
        )}
      </ScrollView>
      {loadingMutation ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <AppButton
          text={t('modal.register')}
          onPress={handleSubmit}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
        />
        // <AppButton
        //   text={t('modal.register')}
        //   disabled={disabled}
        //   onPress={handleSubmit}
        //   style={disabled ? styles.saveButtonDisabled : styles.saveButton}
        //   textStyle={disabled ? styles.saveButtonTextDisabled : styles.saveButtonText}
        // />
      )}
    </KeyboardAvoidingView>
  )
}
