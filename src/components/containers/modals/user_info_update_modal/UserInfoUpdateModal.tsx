import { KeyboardAvoidingView, ScrollView, View } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'
import * as yup from 'yup'
import { useOverlayStore } from '@stores/overlayStore'
import PrimaryButton from '@components/basic/buttons/primary_button'
import TipFooter from '@components/tip_footer'
import { useFormik } from 'formik'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { useInitialAuthSettingStore } from '@stores/initialAuthSettingStore'
import SelectDropdown from 'react-native-select-dropdown'
import { ActivityIndicator } from 'react-native-paper'
import colors from '@config/colors'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import { useUpdateUserProfileMutation } from '@services/redux/features/user/userApi'
import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import { t } from 'i18next'

const userUpdateSchema = yup.object().shape({
  firstName: yup.string().label('first name'),
  lastName: yup.string().label('last name'),
  address: yup.string().label('address'),
  email: yup.string().label('email'),
  communeId: yup.string().label('commune code'),
  wilayaId: yup.string().label('wilaya code'),
  phoneNumber: yup.string().min(10, 'Phone number must be 10 digits').label('phone number'),
})

interface UserFormValues {
  firstName: string
  lastName: string
  address: string
  email?: string
  phoneNumber?: string
  wilayaId: string
  communeId: string
}

interface UserInfoUpdateModalProps {
  defaultValues: Partial<UserFormValues>
}
export default function UserInfoUpdateModal({
  defaultValues,
}: Readonly<UserInfoUpdateModalProps>) {
  const [updateUserInfoMutation] = useUpdateUserProfileMutation()

  const { close } = useOverlayStore()
  const initialValues: UserFormValues = {
    firstName: defaultValues.firstName ?? '',
    lastName: defaultValues.lastName ?? '',
    address: defaultValues.address ?? '',
    email: defaultValues.email ?? '',
    communeId: defaultValues.communeId ?? '',
    wilayaId: defaultValues.wilayaId ?? '',
    phoneNumber: defaultValues.phoneNumber ?? undefined,
  }

  const onSubmit = async (values: UserFormValues) => {
    await updateUserInfoMutation({
      firstName: values.firstName,
      lastName: values.lastName,
      address: values.address,
      email: values?.email ? values.email : undefined,
      phoneNumber: values.phoneNumber,
      communeId: values.communeId,
      wilayaId: values.wilayaId,
    })
  }
  const { handleChange, handleBlur, handleSubmit, values, errors, touched } = useFormik({
    initialValues: initialValues,
    validationSchema: userUpdateSchema,
    onSubmit: onSubmit,
  })

  const {
    data: wilayasData,
    isLoading: wilayasIsLoading,
    isSuccess: wilayasIsSuccess,
  } = useGetAllWilayasQuery({})

  const { data: communesData } = useGetCommunesByWilayaQuery({ id: values.wilayaId })

  const { role } = useInitialAuthSettingStore()
  const addressError = errors.address && touched.address ? errors.address : undefined
  return (
    <KeyboardAvoidingView behavior="height" enabled={true}>
      <ScrollView>{renderContent()}</ScrollView>
    </KeyboardAvoidingView>
  )
  function renderContent() {
    if (wilayasIsLoading) return <ActivityIndicator color={colors.primary} />
    if (wilayasIsSuccess && wilayasData) {
      return (
        <View style={styles.UserInfoUpdateModal}>
          <AppText text={'Update Form'} style={styles.headerTitle} />
          <View style={styles.inputsContainer}>
            <AppTextInput
              label={t('common.first_name')}
              error={addressError}
              inputProps={{
                onChangeText: handleChange('firstName'),
                onBlur: handleBlur('firstName'),
                value: values.firstName,
              }}
            />

            <AppTextInput
              label={t('common.last_name')}
              error={errors.lastName && touched.lastName ? errors.lastName : undefined}
              inputProps={{
                onChangeText: handleChange('lastName'),
                onBlur: handleBlur('lastName'),
                value: values.lastName,
              }}
            />

            <AppTextInput
              label={t('common.email_address')}
              error={errors.email && touched.email ? errors.email : undefined}
              inputProps={{
                onChangeText: handleChange('email'),
                onBlur: handleBlur('email'),
                value: values.email,
                placeholder: '(optional)',
              }}
            />

            <AppTextInput
              label={t('common.phone_number')}
              error={
                errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber : undefined
              }
              inputProps={{
                onChangeText: handleChange('phoneNumber'),
                onBlur: handleBlur('phoneNumber'),
                value: values.phoneNumber,
                placeholder: '(optional)',
              }}
            />

            <AppTextInput
              label={t('seller_orders.Adresse')}
              error={errors.address && touched.address ? errors.address : undefined}
              inputProps={{
                onChangeText: handleChange('address'),
                onBlur: handleBlur('address'),
                value: values.address,
              }}
            />

            <SelectDropdown
              data={wilayasData}
              onSelect={(selectedItem: WilayasRes, index) => {
                handleChange('wilayaId')(selectedItem.id)
              }}
              buttonTextAfterSelection={(selectedItem: WilayasRes) => selectedItem.name}
              rowTextForSelection={(item: WilayasRes) => item.name}
            />

            <SelectDropdown
              data={communesData ?? []}
              onSelect={(selectedItem: CommunesRes, index) => {
                handleChange('communeId')(selectedItem.id)
              }}
              buttonTextAfterSelection={(selectedItem: CommunesRes) => selectedItem.name}
              rowTextForSelection={(item: CommunesRes) => item.name}
            />
          </View>

          <PrimaryButton text={t('seller_offers.edit')} onPress={handleSubmit} />

          {role && role.type === 'user' && (
            <TipFooter
              tipText={t('alerts.skip_msg')}
              action={{
                text: 'Skip',
                onPress: () => {
                  close()
                },
              }}
            />
          )}
        </View>
      )
    }

    return (
      <View>
        <AppText text="Error" />
      </View>
    )
  }
}
