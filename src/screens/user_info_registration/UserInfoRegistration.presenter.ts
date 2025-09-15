/* eslint-disable @typescript-eslint/no-explicit-any */
import { useFormik } from 'formik'
import { useUpdateUserProfileMutation } from '@services/redux/features/user/userApi'
import crashlytics from '@react-native-firebase/crashlytics'
import { setIsSeller, setUser } from '@services/redux/features/user/userSlice'

import { useAppSelector } from '@services/redux/hooks'
import { UserFormValues, UserInfoRegistrationProps } from '@Types/auth.types'
import { userValidationSchema } from '@utils/validation'
import { RootState } from '@services/redux/store'
import { useDispatch, useSelector } from 'react-redux'
import { formatPhoneNumberLogin, phoneNumberInput } from '@utils/format'
import { useSignUpMutation } from '@services/redux/features/auth/authApi'
import { login } from '@services/redux/features/auth/authSlice'
import axiosInstance from '@utils/axiosInstance'

export const useUserInfoRegistration = ({
  navigation,
}: Readonly<UserInfoRegistrationProps>) => {
  const dispatch = useDispatch()
  const [updateUserProfileMutation, { isLoading: userUpdateLoading }] =
    useUpdateUserProfileMutation()
  const [createUserProfile, { isLoading: userCreateLoading }] = useSignUpMutation()

  const userState = useAppSelector((state) => state.user)
  const { loggedin } = useSelector((state: RootState) => state.auth)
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
  let userData
  if (userState?.data?.uid) {
    userData = updateUserProfileMutation
  } else {
    userData = createUserProfile
  }

  const onSubmit = async (values: UserFormValues) => {
    try {
      const data = await userData({
        userDto: {
          firstName: values.firstName ?? undefined,
          phoneNumber: values.phoneNumber
            ? formatPhoneNumberLogin(values.phoneNumber)
            : undefined,
          lastName: values.lastName ?? undefined,
          email: values?.email === '' || !values?.email ? undefined : values.email,
          birthdate: values.birthDay,
          gender: values.gender,
          onBoarded: true,
          isBecomeSeller: false,
        },
        addressDto: {
          wilayaId: values.wilayaId,
          communeId: values.communeId,
        },
      }).unwrap()
      if (data) {
        if (data?.tokens) {
          axiosInstance.defaults.headers.common['Authorization'] =
            `Bearer ${data?.tokens?.accessToken?.token}`
        }
        if (!userState.data?.id) {
          dispatch(
            login({
              onBoarded: false,
              tokens: data?.tokens,
              loggedin: true,
            })
          )
          dispatch(setIsSeller({ isSeller: false }))
        }

        dispatch(
          setUser({
            user: !userState.data?.id ? data?.user : data,
          })
        )

        navigation.navigate('profileChoice')
      }
    } catch (error: any) {
      crashlytics().recordError(error)
    }
  }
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
  } = useFormik({
    initialValues: initialValues,
    validationSchema: userValidationSchema,
    onSubmit: onSubmit,
    // validateOnChange: true,
    // validateOnBlur: true,
  })

  return {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
    isValid,
    dirty,
    setFieldValue,
    userState,
    setValues,
    isLoading: userState?.data?.uid ? userUpdateLoading : userCreateLoading,
    loggedin,
  }
}
