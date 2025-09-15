import PrimaryButton from '@components/basic/buttons/primary_button'
import UploadCoverButton from '@components/basic/buttons/upload_cover_button'
import UploadLogoButton from '@components/basic/buttons/upload_logo_button'
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import i18next, { t } from 'i18next'
import { ActivityIndicator, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import useParticularFormPresenter from './ParticularForm.Presenter'
import { NavigationProps } from '@Types/global.types'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import AppButton from '@components/basic/buttons/app_button'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import PhoneNumberInput from '@components/basic/inputs/phone_number_input'
import AppText from '@components/basic/app_text'
import styles from './styles'
import { logError } from '@utils/firebase'
import { isFileTooLarge } from '@utils/general'
import { launchImageLibrary } from 'react-native-image-picker'
import ConfirmationEditSeller from '@screens/SellerRegistrationScreen/components/ConfirmationEditSeller'
const ParticularForm = ({
  navigation,
  modeEdit,
}: {
  navigation: NavigationProps
  modeEdit: boolean
}) => {
  const {
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    values,
    image,
    setImage,
    cover,
    setCover,
    loadingMutation,
    loadingData,
    setFieldValue,
    wilayasIsSuccess,
    wilayasIsLoading,
    wilayasData,
    communesData,
    wilayaDropdownRef,
    communeDropdownRef,
    setSelectedCommune,
    selectedCommune,
    setSelectedWilaya,
    selectedWilaya,
    dirty,
    confirmationBottomSheetRef,
  } = useParticularFormPresenter({ navigation, modeEdit })

  if (loadingData) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={colors.mainColor} size={'large'} />
      </View>
    )
  }
  const isLangAr = i18next.language === 'ar'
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
          const tooLarge = isFileTooLarge(response)
          if (tooLarge) return
          if (!isCover) {
            setImage(image)
            handleChange('image')(image?.uri)
          } else {
            setCover(image)
            handleChange('cover')(image?.uri)
          }
        }
      }
    ).catch(logError)
  }
  return (
    <>
      <View style={styles.inputsContainer}>
        <View>
          <UploadLogoButton
            image={image}
            removeImage={() => setImage(undefined)}
            onPress={async () => selectGallery()}
          />
        </View>
        <View>
          <UploadCoverButton
            image={cover}
            onPress={async () => selectGallery(true)}
            removeImage={() => setCover(undefined)}
          />
        </View>
        <View style={[styles.particularTextWrapper, { marginTop: -15 }]}>
          <AppTextInput
            editable={true}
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
              placeholder: t('particular.store_name') + ' *',
              placeholderTextColor: colors.goodBlack,
            }}
          />
        </View>
        <View style={styles.particularTextWrapper}>
          <AppTextInput
            textAlignVertical="top"
            editable={true}
            multiline
            numberOfLines={4}
            error={errors.description && touched.description ? errors.description : undefined}
            inputProps={{
              onChangeText: handleChange('description'),
              onBlur: () => {
                handleBlur('description')
                const trimmedValue = values?.description?.trimEnd()
                setFieldValue('description', trimmedValue)
              },
              value: values?.description?.trimStart(),
              placeholder: t('common.desc_of_your_store'),
              placeholderTextColor: colors.goodBlack,
            }}
          />
        </View>
        {wilayasIsLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          wilayasIsSuccess &&
          wilayasData && (
            <>
              <View>
                <AppDropDownSelect
                  error={touched.wilayaId && errors.wilayaId ? errors.wilayaId : undefined}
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
                />
              </View>
              <View>
                <AppDropDownSelect
                  ref={communeDropdownRef}
                  data={communesData ?? []}
                  onSelect={(selectedItem: CommunesRes) => {
                    handleChange('communeId')(selectedItem.id)
                    setSelectedCommune(selectedItem)
                  }}
                  error={touched.communeId && errors.communeId ? errors.communeId : undefined}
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
                          // opacity: allowedToEdit ? 1 : 0.5,
                        }}
                        textStyle={styles.dropdownCustomButtonTextStyle}
                        onPress={() => {
                          communeDropdownRef.current?.openDropdown()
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
                />
              </View>
              <View style={styles.particularTextWrapper}>
                <AppTextInput
                  editable={true}
                  icon={
                    <Ionicons
                      name="location-outline"
                      size={28}
                      color={colors.inputPlaceHolder}
                    />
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
                    placeholder: t('common.Exact_address'),
                    placeholderTextColor: colors.goodBlack,
                  }}
                />
                <AppText
                  text={t('common.Exact_address_tip')}
                  style={styles.particularTextTip}
                />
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
                  error={
                    errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber : undefined
                  }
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
                    <MaterialIcons
                      name="mail-outline"
                      size={25}
                      color={colors.inputPlaceHolder}
                    />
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
                    placeholder: t('common.particular_email'),
                    placeholderTextColor: colors.goodBlack,
                  }}
                />
              </View>
            </>
          )
        )}
        <View>
          <PrimaryButton
            loading={loadingMutation}
            text={modeEdit ? t('seller_offers.edit') : t('modal.register')}
            onPress={() => {
              if (modeEdit) {
                if (dirty) {
                  confirmationBottomSheetRef.current?.snapToIndex(0)
                  return
                }
                navigation?.goBack()
              } else {
                handleSubmit()
              }
            }}
          />
        </View>
      </View>
      <ConfirmationEditSeller
        bottomSheetRef={confirmationBottomSheetRef}
        closeModal={() => confirmationBottomSheetRef.current?.close()}
        snapPoints={['40%']}
        onConfirm={() => {
          handleSubmit()
          confirmationBottomSheetRef.current?.close()
        }}
      />
    </>
  )
}

export default ParticularForm
