/* eslint-disable @typescript-eslint/no-explicit-any */
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { useEffect, useState } from 'react'

import { onGoogleButtonPress } from '@services/api/firebaseApi'
import Config from 'react-native-config'
import { useDispatch } from 'react-redux'
import { useSignInMutation } from '@services/redux/features/auth/authApi'
import { useAppSelector } from '@services/redux/hooks'
import { WelcomeScreenProps, LoginFormValues } from '@Types/auth.types'
import { EmailValidationSchema, SignInValidationSchema } from '@utils/validation'
import crashlytics from '@react-native-firebase/crashlytics'
import { useTranslation } from 'react-i18next'
import { login } from '@services/redux/features/auth/authSlice'
import { setIsSeller, setUser } from '@services/redux/features/user/userSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useGenerateOtpMutation } from '@services/redux/features/user/userApi'
import Toast from 'react-native-toast-message'
import { formatPhoneNumberLogin } from '@utils/format'
import { logError } from '@utils/firebase'
import axiosInstance from '@utils/axiosInstance'

export const handleErrorAuthPhone = (err: any) => {
  let msg = ''
  switch (err?.data?.code) {
    case 'auth/too-many-requests':
      msg = 'Too many requests. Please try again later.'
      break
    case 'auth/invalid-phone-number':
      msg = 'The phone number is invalid.'
      break
    case 'auth/quota-exceeded':
      msg = 'Maximum OTP attempts'
      break
    default:
      msg = 'Something went wrong. Please try again later.'
      break
  }
  return msg
}
export const useWelcomeScreenPresenter = ({ navigation }: WelcomeScreenProps) => {
  const [signInChoice, setSignInChoice] = useState<'phone' | 'email'>('phone')
  const [errorModalData, setErrorModalData] = useState<{
    error: string
    open: boolean
  }>()
  const dispatch = useDispatch()
  const [signInEmailPhoneLoading, setSignInEmailPhoneLoading] = useState(false)
  // const [signInWithGoogleHook, { isLoading: isLoadingGoogle }] = useSignInMutation({})
  const [signInWithFacebookHook, { isLoading: isLoadingFacebook }] = useSignInMutation({})
  const fmctoken = useAppSelector((state) => state.auth.fmcToken)
  const { targetPage, params } = useAppSelector((state) => state.redirect)
  const { data: userData } = useAppSelector((state) => state.user)
  const [signIn, { isLoading: isLoadingAuth }] = useSignInMutation()
  const { t } = useTranslation()
  crashlytics().log('User in welcome screen')

  useEffect(() => {
    // if (Config.GOOGLE_WEB_CLIENT_ID !== undefined) {
    GoogleSignin.configure({
      iosClientId: Config.GOOGLE_WEB_CLIENT_ID,
      webClientId: Config.GOOGLE_WEB_CLIENT_ID,
      scopes: ['profile', 'email'],
    })
    // }
  }, [])
  // useEffect(() => {
  //   const backAction = () => {
  //     // setConfirmationResult(null)
  //     const currentRoute = navigation.getState().routes[navigation.getState().index]

  //     if (currentRoute.name === 'userRegistration') {
  //       navigation.popToTop()
  //       return true
  //     }

  // if (navigation.canGoBack()) {
  //   navigation.goBack()
  // } else {
  //   Alert.alert(
  //     'Exit App',
  //     'Are you sure you want to exit?',
  //     [
  //       {
  //         text: 'Cancel',
  //         style: 'cancel',
  //       },
  //       {
  //         text: 'Exit',
  //         onPress: () => BackHandler.exitApp(),
  //       },
  //     ],
  //     { cancelable: false }
  //   )
  // }
  //   return true
  // }

  // const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)

  //   return () => backHandler.remove()
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])

  const initialValues: LoginFormValues = {
    phoneNumber: '',
    email: '',
  }

  const [generateOtp] = useGenerateOtpMutation()
  const onSubmit = async (values: LoginFormValues) => {
    if (signInChoice === 'phone') {
      try {
        setSignInEmailPhoneLoading(true)
        const data = await generateOtp({
          phoneNumber: formatPhoneNumberLogin(values.phoneNumber) ?? '',
        }).unwrap()
        navigation.navigate('Otp', {
          confirmationResult: data,
          phoneNumber: values.phoneNumber as string,
        })
      } catch (error: any) {
        logError(error)
        Toast.show({
          type: 'error',
          text1: handleErrorAuthPhone(error),
          visibilityTime: 4000,
          autoHide: true,
          onPress: () => Toast.hide(),
          swipeable: false,
        })
      } finally {
        setSignInEmailPhoneLoading(false)
      }
    } else {
      try {
        setSignInEmailPhoneLoading(true)
        const resp = await generateOtp({ email: values.email }).unwrap()
        navigation.navigate('Otp', {
          email: values.email as string,
        })
      } catch (error: any) {
        // crashlytics().recordError(error)
        // Alert.alert('Failed to send email link !')
      } finally {
        setSignInEmailPhoneLoading(false)
      }
    }
  }
  const onGoogleConnect = () => {
    onGoogleButtonPress()
      .then(async (authRes) => {
        authRes.user.email &&
          (await AsyncStorage.setItem('emailForSignIn', authRes.user.email))
        const firebasetoken = await authRes.user.getIdToken()
        try {
          const resp = await signIn({
            provider: 'google_com',
            username: authRes.user.email ?? '',
            token: firebasetoken,
            fcmToken: fmctoken,
          })
          const { data } = resp
          if (data?.tokens) {
            axiosInstance.defaults.headers.common['Authorization'] =
              `Bearer ${data?.tokens?.accessToken?.token}`
          }
          if (resp?.error?.data.code === 'auth/user-not-found') {
            dispatch(
              setUser({
                user: {
                  firstName: authRes?.additionalUserInfo?.profile?.given_name,
                  lastName: authRes?.additionalUserInfo?.profile?.family_name,
                  email: authRes.user.email ?? undefined,
                  ...userData,
                },
              })
            )
            navigation.navigate('userRegistration')
            return
          }
          // if (data && data?.user?.onBoarded) {
          if (data?.user?.seller && !data?.user?.seller?.deletedAt) {
            dispatch(setIsSeller({ isSeller: true }))
            dispatch(
              setUser({
                user: data?.user,
              })
            )
          } else {
            dispatch(setIsSeller({ isSeller: false }))
            dispatch(
              setUser({
                user: data?.user,
              })
            )
          }

          dispatch(
            login({
              onBoarded: true,
              tokens: data?.tokens,
              loggedin: true,
            })
          )
          // if (data?.user?.isBecomeSeller) {
          // } else {
          //   navigation.navigate(targetPage ?? 'main', params)
          // }
          // }
          //  else if (data) {
          //   if (data?.user?.seller) {
          //     dispatch(setIsSeller({ isSeller: true }))
          //   }
          //   dispatch(
          //     login({
          //       onBoarded: data?.user?.onBoarded,
          //       loggedin: true,
          //       tokens: data?.tokens ?? null,
          //     })
          //   )
          //   dispatch(
          //     setUser({
          //       user: data?.user ?? null,
          //     })
          //   )
          //   navigation.navigate('userRegistration')
          // }
        } catch (error) {}
      })
      .catch((error) => {
        setErrorModalData({
          error: t('google.error'),
          open: true,
        })
        logError(error)
      })
  }

  const onSwitchPhoneEmail = async () => {
    if (signInChoice === 'email') {
      setSignInChoice('phone')
    } else {
      setSignInChoice('email')
    }
  }

  const onFacebookConnect = () => {
    // onFacebookButtonPress().then(async (authRes) => {
    //   const firebasetoken = await authRes?.user.getIdToken()
    //   const data = await signInWithFacebookHook({
    //     firebaseToken: firebasetoken as string,
    //     fcmToken: fmctoken as string,
    //   }).unwrap()
    //   if (data) {
    //     if (!data.user.onBoarded) {
    //       dispatch(
    //         login({
    //           onBoarded: data.user.onBoarded,
    //           tokens: data.tokens,
    //           loggedin: true,
    //         })
    //       )
    //       dispatch(setUser({ user: data.user }))
    //       navigation.navigate('EnterpriseRegistration')
    //     } else {
    //       dispatch(
    //         login({
    //           onBoarded: data.user.onBoarded,
    //           tokens: data.tokens,
    //           loggedin: true,
    //         })
    //       )
    //       dispatch(setUser({ user: data.user }))
    //     }
    //   }
    // })
  }

  return {
    signInChoice,
    setSignInChoice,
    initialValues,
    onSubmit,
    errorModalData,
    setErrorModalData,
    signInEmailPhoneLoading,
    SignInValidationSchema,
    EmailValidationSchema,
    dispatch,
    isLoadingGoogle: isLoadingAuth,
    signInWithFacebookHook,
    isLoadingFacebook,
    onFacebookConnect,
    onGoogleConnect,
    onSwitchPhoneEmail,
    fmctoken,
    t,
  }
}
