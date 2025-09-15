import { useSignInMutation } from '@services/redux/features/auth/authApi'
import crashlytics from '@react-native-firebase/crashlytics'
import { useEffect, useState } from 'react'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { formatPhoneNumberLogin } from '@utils/format'
import { t } from 'i18next'
import { useDispatch } from 'react-redux'
import { setIsSeller, setUser } from '@services/redux/features/user/userSlice'
import { login } from '@services/redux/features/auth/authSlice'
import { useAppSelector } from '@services/redux/hooks'
import { logError } from '@utils/firebase'
import { useGenerateOtpMutation } from '@services/redux/features/user/userApi'
import { handleErrorAuthPhone } from '@screens/welcome_screen/WelcomeScreen.presenter'
import Toast from 'react-native-toast-message'
import axiosInstance from '@utils/axiosInstance'
const handleErrorValidateOtp = (err: any) => {
  let msg = ''
  switch (err?.data?.code) {
    case 'auth/invalid-verification-code':
      msg = 'Code OTP invalide.'
      break
    case 'auth/code-expired':
      msg = 'Code OTP expiré.'
      break
    case 'auth/too-many-requests':
      msg = 'Too many requests. Please try again later.'
      break
    case 'auth/quota-exceeded':
      msg = 'Maximum OTP attempts'
      break
    default:
      msg = err?.data?.message
        ? err.data.message
        : 'Something went wrong. Please try again later.'
      break
  }
  return msg
}
export default function signInLoadinguseOtpScreenPresenter({
  phoneNumber,
  navigation,
  email,
}: {
  phoneNumber?: string
  email?: string
  navigation: NavigationProp<ParamListBase>
}) {
  const [signInHook, { isLoading: signInLoading, error: signInError }] = useSignInMutation({
    fixedCacheKey: 'loginviaotp',
  })
  const dispatch = useDispatch()
  const [signIn] = useSignInMutation({})
  const [otpCode, setOtpCode] = useState('')
  const [timeLeft, setTimeLeft] = useState(60)
  const [isButtonVisible, setIsButtonVisible] = useState(false)
  const [otpLoading, setOtpLoading] = useState(false)
  const { targetPage, params } = useAppSelector((state) => state.redirect)
  const { data } = useAppSelector((state) => state.user)
  const { fmcToken } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)

      return () => clearInterval(timer)
    } else {
      setIsButtonVisible(true)
    }
  }, [timeLeft])
  const [errorModalData, setErrorModalData] = useState<{
    error: string
    open: boolean
  }>()
  const handleValidationNumber = async (text: string) => {
    setOtpLoading(true)
    const value = email ? email : formatPhoneNumberLogin(phoneNumber) ?? ''
    await signIn({
      token: text,
      username: value,
      provider: email ? 'email' : 'phone',
      fcmToken: fmcToken,
    })
      .unwrap()
      .then((data) => {
        dispatch(
          login({
            onBoarded: true,
            tokens: data?.tokens,
            loggedin: true,
          })
        )
        if (data?.tokens) {
          axiosInstance.defaults.headers.common['Authorization'] =
            `Bearer ${data?.tokens?.accessToken?.token}`
        }
        dispatch(
          setUser({
            user: data?.user,
          })
        )
        if (data?.user?.seller && !data?.user?.seller?.deletedAt) {
          dispatch(setIsSeller({ isSeller: true }))
        } else {
          dispatch(setIsSeller({ isSeller: false }))
        }
        if (data?.user?.onBoarded) {
          targetPage && !data?.user?.seller && navigation.navigate(targetPage, params)
        } else {
          navigation.navigate('userRegistration')
        }
      })
      .catch((err) => {
        logError(err)
        if (err?.data?.code === 'auth/user-not-found') {
          if (err?.data?.tokens) {
            axiosInstance.defaults.headers.common['Authorization'] =
              `Bearer ${err?.data?.tokens?.accessToken?.token}`
          }
          dispatch(
            email
              ? setUser({
                  user: {
                    ...data,
                    email: value,
                  },
                })
              : setUser({
                  user: {
                    ...data,
                    phoneNumber: value,
                  },
                })
          )
          navigation.navigate('userRegistration')
          return
        }
        setErrorModalData({
          error: t(handleErrorValidateOtp(err)),
          open: true,
        })
        setOtpLoading(false)
      })
    setOtpLoading(false)
  }
  const handleChangeOtpCode = (text: string) => {
    setOtpCode(text.replace(/\D/g, ''))
  }
  crashlytics().log('Entering OTP Screen')

  // const [receiveSmsPermission, setReceiveSmsPermission] = useState('')

  // const requestSmsPermission = async () => {
  //   try {
  //     const permission = await PermissionsAndroid.request(
  //       PermissionsAndroid.PERMISSIONS.RECEIVE_SMS
  //     )
  //     setReceiveSmsPermission(permission)
  //   } catch (err) {
  //   }
  // }

  // useEffect(() => {
  //   requestSmsPermission()
  // }, [])
  // useEffect(() => {
  //   // if (receiveSmsPermission === 'granted' || receiveSmsPermission === 'never_ask_again') {
  //     let subscriber = DeviceEventEmitter.addListener('onSMSReceived', (message) => {
  //       const { messageBody } = JSON.parse(message)
  //       handleValidationNumber(extractCode(messageBody) ?? '')
  //     })
  //     return () => {
  //       subscriber.remove()
  //     }
  //   // }
  // }, [])
  const [generateOtp] = useGenerateOtpMutation({})
  const resendRequest = async () => {
    const data = email
      ? {
          email,
        }
      : {
          phoneNumber: formatPhoneNumberLogin(phoneNumber) ?? '',
        }
    try {
      await generateOtp(data).unwrap()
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
    }
  }
  return {
    isButtonVisible,
    signInHook,
    signInLoading: otpLoading,
    signInError,
    errorModalData,
    timeLeft,
    setErrorModalData,
    setIsButtonVisible,
    setTimeLeft,
    handleValidationNumber,
    otpCode,
    handleChangeOtpCode,
    resendRequest,
  }
}
