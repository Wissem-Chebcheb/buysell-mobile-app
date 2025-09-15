import { useUpdateUserProfileMutation } from '@services/redux/features/user/userApi'
import { setUser } from '@services/redux/features/user/userSlice'
import { useAppSelector } from '@services/redux/hooks'
import { UserFormValues } from '@Types/auth.types'
import { logError } from '@utils/firebase'
import { formatPhoneNumberLogin, phoneNumberInput } from '@utils/format'
import { userValidationSchema } from '@utils/validation'
import { useFormik } from 'formik'
import { t } from 'i18next'
import { useState } from 'react'
import Toast from 'react-native-toast-message'
import { useDispatch, useSelector } from 'react-redux'

export const useEditUserPresenter = () => {
  const [updateUserProfileMutation, { isLoading: isLoadingUpdate }] =
    useUpdateUserProfileMutation()
  const dispatch = useDispatch()
  const userState = useAppSelector((state) => state.user)

  const [isEdit, setIsEdit] = useState<boolean>(false)
  const onSubmit = async (values: UserFormValues) => {
    try {
      const data = await updateUserProfileMutation({
        userDto: {
          firstName: values.firstName ?? undefined,
          phoneNumber: values.phoneNumber
            ? formatPhoneNumberLogin(values.phoneNumber)
            : undefined,
          lastName: values.lastName ?? undefined,
          email: values.email ? values.email : undefined,
          birthdate: values.birthDay,
          gender: values.gender,
          onBoarded: false,
        },
        addressDto: {
          wilayaId: values.wilayaId,
          communeId: values.communeId,
        },
      }).unwrap()
      if (data) {
        dispatch(
          setUser({
            user: {
              ...data,
              seller: userState.data?.seller,
            },
          })
        )
        setIsEdit(false)
      }
    } catch (error: any) {
      if (error?.data?.code === 'DUPLICATED_PHONENUMBER') {
        Toast.show({
          text1: t('common.phone_already'),
          type: 'error',
          visibilityTime: 4000,
        })
      }
      logError(error)
    }
  }
  const initialValues: UserFormValues = {
    firstName: userState?.data?.firstName ?? undefined,
    lastName: userState?.data?.lastName ?? undefined,
    email: userState?.data?.email ?? undefined,
    birthDay: new Date(2006, 1, 1),
    gender: 'male',
    onBoarded: true,
    wilayaId: userState.data?.address?.wilaya.id,
    communeId: userState.data?.address?.commune.id,
    phoneNumber: phoneNumberInput(userState.data?.phoneNumber ?? '') ?? undefined,
  }
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: userValidationSchema(),
    onSubmit: onSubmit,
  })

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
    setFieldValue,
    setValues,
  } = formik

  return {
    isEdit,
    onSubmit,
    isLoadingUpdate,
    handleChange,
    handleBlur,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty,
    setFieldValue,
    setValues,
    setIsEdit,
    data: userState.data,
  }
}
