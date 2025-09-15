import { View, ScrollView } from 'react-native'
import styles from './style/index'
import colors from '@config/colors'
import AppTextInput from '@components/basic/inputs/app_text_input'
import PhoneNumberInput from '@components/basic/inputs/phone_number_input'
import { t } from 'i18next'
import AppText from '@components/basic/app_text'
import AppButton from '@components/basic/buttons/app_button'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import UploadLogoButton from '@components/basic/buttons/upload_logo_button'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Ionicons from 'react-native-vector-icons/Ionicons'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
// react-native-documents
import useSellerInformationRegistrationPresenter from './SellerInformationRegistration.presenter'
import { createEnterpriseType, SellerTypeEnum } from '@Types/supplier.types'
import { ChangeEvent, Dispatch, SetStateAction, useEffect } from 'react'
import { FormikErrors, FormikTouched } from 'formik'
import PrimaryButton from '@components/basic/buttons/primary_button'
import i18n from '@i18n/i18n.config'
import { logError } from '@utils/firebase'
import UploadCoverButton from '@components/basic/buttons/upload_cover_button'
import { isFileTooLarge } from '@utils/general'
import { launchImageLibrary } from 'react-native-image-picker'
import Body from '@components/Text/Body'

interface SellerInformationRegistrationProps {
  navigation: any
  type?: SellerTypeEnum
  activitiesData: string[]
  activitiesIsLoading: boolean
  activitiesIsSuccess: boolean
  communesData: string[]
  communesIsLoading: boolean
  certify: boolean
  dirty: boolean
  errors: FormikErrors<createEnterpriseType>
  handleBlur: {
    (e: React.FocusEvent<any, Element>): void
    <T = any>(fieldOrEvent: T): T extends string ? (e: any) => void : void
  }
  handleChange: {
    (e: React.ChangeEvent<any>): void
    <T_1 = string | ChangeEvent<any>>(
      field: T_1
    ): T_1 extends React.ChangeEvent<any> ? void : (e: string | React.ChangeEvent<any>) => void
  }
  handleSubmit: (e?: React.FormEvent<HTMLFormElement>) => void
  isValid: boolean
  sellerFieldsTranslationStrings: {
    [key: string]: string
  }
  setFieldValue: (
    field: string,
    value: any,
    shouldValidate?: boolean
  ) => Promise<void> | Promise<FormikErrors<createEnterpriseType>>
  touched: FormikTouched<createEnterpriseType>
  values: createEnterpriseType
  image?: any
  setImage: Dispatch<SetStateAction<any | undefined>>
  setCover: Dispatch<SetStateAction<any | undefined>>
  cover?: any
  editInfo?: boolean
  sellerMutationIsLoading?: boolean
}
export default function SellerInformationRegistration({
  navigation,
  type,
  activitiesData,
  activitiesIsLoading,
  activitiesIsSuccess,
  communesData,
  errors,
  handleBlur,
  handleChange,
  sellerFieldsTranslationStrings,
  setFieldValue,
  touched,
  values,
  image,
  setImage,
  editInfo,
  handleSubmit,
  dirty,
  isValid,
  sellerMutationIsLoading,
  setCover,
  cover,
  certify,
}: Readonly<SellerInformationRegistrationProps>) {
  const {
    seller,
    allowedToEdit,
    selectedActivity,
    selectedWilaya,
    selectedCommune,
    setSelectedActivity,
    setSelectedCommune,
    setSelectedWilaya,
    wilayasData,
    wilayasIsLoading,
    wilayaDropdownRef,
    communeDropdownRef,
    domaineDropdownRef,
    scrollViewRef,
  } = useSellerInformationRegistrationPresenter({ type, navigation, certify })
  useEffect(() => {
    if (!wilayasIsLoading && values?.wilayaId) {
      const wilaya = wilayasData.find((w: any) => w.id === values.wilayaId)
      if (wilaya) setSelectedWilaya(wilaya)
    }
  }, [wilayasIsLoading, values?.wilayaId])
  useEffect(() => {
    if (communesData && values?.communeId) {
      const commune = communesData.find((c: any) => c.id === values.communeId)
      if (commune) setSelectedCommune(commune)
    }
  }, [communesData, values?.communeId])

  useEffect(() => {
    if (activitiesData && values?.mainActivity) {
      const activity = activitiesData.find(
        (activity: any) => activity.code === values.mainActivity
      )
      if (activity) {
        setSelectedActivity(activity)
      }
    }
  }, [activitiesData, values?.mainActivity])

  // useEffect(() => {
  //   if (seller?.profilePath) {
  //     setImage({
  //       name: 'profilepath',
  //       type: 'image/jpg',
  //       uri: `${Config.BASE_URL}/${seller?.profilePath}`,
  //       fileCopyUri: null,
  //       size: 0,
  //     })
  //   }
  // }, [])
  const isLangAr = i18n.language === 'ar'
  const selectGallery = async (isCover?: boolean) => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: 1,
      },
      (response) => {
        if (response.didCancel) return
        if (response?.assets && response?.assets.length > 0) {
          const image = response?.assets[0]
          const isTooLarge = isFileTooLarge(response)
          if (isTooLarge) return
          if (!isCover) {
            setImage(response?.assets[0])
            handleChange('image')(image?.uri)
          } else {
            setCover(response?.assets[0])
            handleChange('cover')(image?.uri)
          }
        }
      }
    ).catch(logError)
  }
  return (
    <ScrollView
      ref={scrollViewRef}
      contentContainerStyle={styles.EnterpriseRegistrationScreen}
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.inputsContainer}>
        <View>
          <UploadLogoButton
            image={image}
            removeImage={() => setImage(undefined)}
            onPress={() => selectGallery()}
          />
        </View>
        <View>
          <UploadCoverButton
            image={cover}
            onPress={async () => selectGallery(true)}
            removeImage={() => setCover(undefined)}
          />
        </View>
        <View style={styles.enterpriseTextWrapper}>
          <AppTextInput
            editable={allowedToEdit}
            icon={
              <Ionicons name="storefront-outline" size={25} color={colors.inputPlaceHolder} />
            }
            error={errors.name && touched.name ? errors.name : undefined}
            inputProps={{
              onChangeText: handleChange('name'),
              onBlur: () => {
                handleBlur('name')
                const trimmedValue = values?.name?.trimStart()?.trimEnd()
                setFieldValue('name', trimmedValue)
              },
              value: values?.name?.trimStart(),
              placeholder: t(sellerFieldsTranslationStrings?.name) + ' *',
              placeholderTextColor: colors.goodBlack,
            }}
          />
          <AppText
            text={t('common.Name_of_your_enterprise_tip')}
            style={styles.enterpriseTextTip}
          />
        </View>
        <View style={styles.enterpriseTextWrapper}>
          <AppTextInput
            textAlignVertical="top"
            editable={true}
            multiline
            numberOfLines={4}
            error={errors.description ? errors.description : undefined}
            inputProps={{
              onChangeText: handleChange('description'),
              onBlur: () => {
                handleBlur('description')
                const trimmedValue = values?.description?.trimEnd()
                setFieldValue('description', trimmedValue)
              },
              value: values?.description?.trimStart(),
              placeholder: t(sellerFieldsTranslationStrings?.desc),
              placeholderTextColor: colors.goodBlack,
            }}
          />
        </View>

        <View style={{ gap: 5 }}>
          <AppDropDownSelect
            ref={domaineDropdownRef}
            error={
              touched.mainActivity && errors.mainActivity ? errors.mainActivity : undefined
            }
            data={activitiesData || []}
            onSelect={(selectedItem, index) => {
              if (allowedToEdit) {
                handleChange('mainActivity')(selectedItem.code)
                setSelectedActivity(selectedItem)
              }
            }}
            buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
              return selectedItem.label
            }}
            rowTextForSelection={(item: { id: string; label: string }) => {
              return item.label
            }}
            renderCustomizedButtonChild={(
              _selectedItem: {
                id: string
                label: string
              },
              _index
            ) => (
              <AppButton
                text={selectedActivity ? selectedActivity.label : `${t('domain')} *`}
                style={{
                  ...styles.dropdownCustomButtonStyle,
                  opacity: allowedToEdit ? 1 : 0.5,
                }}
                textStyle={{
                  ...styles.dropdownCustomButtonTextStyle,
                }}
                onPress={() => {
                  if (allowedToEdit) {
                    domaineDropdownRef.current?.openDropdown()
                  }
                }}
                icon={
                  <AntDesign name="appstore-o" size={22} color={colors.inputPlaceHolder} />
                }
              />
            )}
            disabled={!allowedToEdit}
          />
          {errors?.mainActivity && (
            <Body.B14 color={colors.notificationColor} text={errors?.mainActivity} />
          )}
        </View>

        <View style={{ gap: 5 }}>
          <AppDropDownSelect
            ref={wilayaDropdownRef}
            data={wilayasData}
            onSelect={(selectedItem: WilayasRes) => {
              handleChange('wilayaId')(selectedItem.id)
              setSelectedWilaya(selectedItem)
              setSelectedCommune(null) // Reset commune when wilaya changes
              setFieldValue('communeId', null) // Clear communeId value
            }}
            buttonTextAfterSelection={(selectedItem: WilayasRes) => {
              return isLangAr ? selectedItem.nameAr : selectedItem.name
            }}
            rowTextForSelection={(item: WilayasRes) => {
              return isLangAr ? item.nameAr : item.name
            }}
            renderCustomizedButtonChild={(_selectedItem, _index) => {
              let wilayaLabel = t('common.wilaya') + ' *'

              if (selectedWilaya) {
                wilayaLabel =
                  i18n.language !== 'ar' ? selectedWilaya.name : selectedWilaya.nameAr
              }
              return (
                <AppButton
                  text={wilayaLabel}
                  style={{
                    ...styles.dropdownCustomButtonStyle,
                    opacity: allowedToEdit ? 1 : 0.5,
                  }}
                  textStyle={styles.dropdownCustomButtonTextStyle}
                  onPress={() => {
                    if (allowedToEdit) {
                      wilayaDropdownRef.current?.openDropdown()
                    }
                  }}
                  icon={
                    <Ionicons
                      name="location-outline"
                      size={28}
                      color={colors.inputPlaceHolder}
                    />
                  }
                />
              )
            }}
            disabled={!allowedToEdit}
          />
          {errors?.wilayaId && (
            <Body.B14 color={colors.notificationColor} text={errors?.wilayaId} />
          )}
        </View>
        <View style={{ gap: 5 }}>
          <AppDropDownSelect
            error={touched.communeId && errors.communeId ? errors.communeId : undefined}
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
                communeLabel =
                  i18n.language !== 'ar' ? selectedCommune.name : selectedCommune.nameAr
              }
              return (
                <AppButton
                  text={communeLabel}
                  style={{
                    ...styles.dropdownCustomButtonStyle,
                    opacity: allowedToEdit ? 1 : 0.5,
                  }}
                  textStyle={styles.dropdownCustomButtonTextStyle}
                  onPress={() => {
                    if (allowedToEdit) {
                      communeDropdownRef.current?.openDropdown()
                    }
                  }}
                  icon={
                    <Ionicons
                      name="location-outline"
                      size={28}
                      color={colors.inputPlaceHolder}
                    />
                  }
                />
              )
            }}
            disabled={!allowedToEdit}
          />
          {errors?.communeId && (
            <Body.B14 color={colors.notificationColor} text={errors?.communeId} />
          )}
        </View>
        <View style={styles.enterpriseTextWrapper}>
          <AppTextInput
            editable={allowedToEdit}
            icon={
              <Ionicons name="location-outline" size={28} color={colors.inputPlaceHolder} />
            }
            error={errors.address && touched?.address ? errors.address : undefined}
            inputProps={{
              onChangeText: handleChange('address'),
              onBlur: () => {
                handleBlur('address')
                const trimmedValue = values?.address?.trimStart()?.trimEnd()
                setFieldValue('address', trimmedValue)
              },
              value: values?.address?.trimStart(),
              placeholder: `${t('common.Exact_address')} *`,
              placeholderTextColor: colors.goodBlack,
            }}
          />
          <AppText text={t('common.Exact_address_tip')} style={styles.enterpriseTextTip} />
        </View>
        <View>
          <PhoneNumberInput
            editable={true}
            inputProps={{
              placeholder: t('common.professional_phone_number') + ' *',
              keyboardType: 'phone-pad',
              maxLength: 10,
              onChangeText: handleChange('phoneNumber'),
              onBlur: handleBlur('phoneNumber'),
              value: values?.phoneNumber?.trim(),
            }}
            error={errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber : undefined}
          />
        </View>
        <View>
          <PhoneNumberInput
            editable={true}
            inputProps={{
              placeholder: t('common.fix_number'),
              keyboardType: 'phone-pad',
              maxLength: 10,
              onChangeText: handleChange('fixePhoneNumber'),
              onBlur: handleBlur('fixePhoneNumber'),
              value: values?.fixePhoneNumber?.trim(),
            }}
            error={
              errors.fixePhoneNumber && touched.fixePhoneNumber
                ? errors.fixePhoneNumber
                : undefined
            }
          />
        </View>
        <View>
          <AppTextInput
            editable={true}
            icon={
              <MaterialIcons name="mail-outline" size={25} color={colors.inputPlaceHolder} />
            }
            error={errors.email && touched.email ? errors.email : undefined}
            inputProps={{
              onChangeText: handleChange('email'),
              onBlur: () => {
                handleBlur('email')
                const trimmedValue = values?.email?.trimStart()?.trimEnd()
                setFieldValue('email', trimmedValue)
              },
              value: values?.email?.trimStart(),
              placeholder: t(sellerFieldsTranslationStrings?.email),
              placeholderTextColor: colors.goodBlack,
            }}
          />
        </View>
        <View>
          <PrimaryButton
            // disabled={dirty ? !isValid : true}
            loading={sellerMutationIsLoading}
            onPress={handleSubmit}
            text={t('common.save')}
          />
        </View>
        {/* )} */}
      </View>
    </ScrollView>
  )
}
