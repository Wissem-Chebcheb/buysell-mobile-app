import { OtpScreenNavigationProp } from '@Types/auth.types'
import { useTranslation } from 'react-i18next'
import { openInbox } from 'react-native-email-link'
import { onEmailSignInWithLink, onSendEmailLink } from '@services/api/firebaseApi'
import { useEffect, useState } from 'react'
import { Linking } from 'react-native'
import { useSignInMutation } from '@services/redux/features/auth/authApi'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { login } from '@services/redux/features/auth/authSlice'
import crashlytics from '@react-native-firebase/crashlytics'
import { setUser } from '@services/redux/features/user/userSlice'
import { logError } from '@utils/firebase'

interface EmailSignInScreenProps {
  navigation: OtpScreenNavigationProp
  route: any
}

export default function useEmailSignInScreenPresenter({
  navigation,
  route,
}: EmailSignInScreenProps) {
  const dispatch = useAppDispatch()
  const { email } = route.params
  const { t } = useTranslation()
  const [signInHook, { isLoading: signInLoading, isSuccess: signInSuccess }] =
    useSignInMutation()
  const [deepLinkUrl, setDeepLinkUrl] = useState<string | null>(null)
  const fmctoken = useAppSelector((state) => state.auth.fmcToken)
  const [resendDisabled, setResendDisabled] = useState<boolean>(false)
  const [timer, setTimer] = useState<number>(0)

  crashlytics().log('Entering Email SignIn Screen')

  const onChoosingToResentEmail = async () => {
    setResendDisabled(true)
    setTimer(60)
    onSendEmailLink(email as string)
    setTimeout(() => {
      setResendDisabled(false)
      setTimer(0)
    }, 60000)
  }
  const onClickingOpenTheMailApp = async () => {
    openInbox()
  }

  useEffect(() => {
    const getUrlAsync = async () => {
      // Get the deep link used to open the app
    }

    getUrlAsync()
  }, [])

  useEffect(() => {
    // Handle deep link URLs that come after app launch
    const handleDeepLink = ({ url }: { url: string }) => {
      setDeepLinkUrl(url)
    }

    const onReceivingTheLink = async () => {
      const authRes = await onEmailSignInWithLink(deepLinkUrl as string, email)
      const firebaseToken = await authRes?.user.getIdToken()
      try {
        const data = await signInHook({
          firebaseToken: firebaseToken as string,
          fcmToken: fmctoken as string,
        }).unwrap()
        if (data) {
          if (!data.user.onBoarded) {
            dispatch(
              login({
                onBoarded: data.user.onBoarded,
                tokens: data.tokens,
                loggedin: false,
              })
            )
            dispatch(setUser({ user: data.user }))
            navigation.navigate('userRegistration')
          } else {
            dispatch(
              login({
                onBoarded: data.user.onBoarded,
                tokens: data.tokens,
                loggedin: true,
              })
            )
            dispatch(setUser({ user: data.user }))
          }
        }
      } catch (error) {
        logError(error)
      }
    }

    // const getSenderEmail = async () => {
    //   if (email) {
    //     setEmailOfSender(email)
    //   }
    // }

    const subscription = Linking.addEventListener('url', handleDeepLink)
    if (deepLinkUrl) {
      onReceivingTheLink()
    }
    // getSenderEmail()
    return () => {
      subscription.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepLinkUrl])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (resendDisabled) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1)
      }, 1000)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [resendDisabled])

  return {
    onChoosingToResentEmail,
    onClickingOpenTheMailApp,
    isLoading: signInLoading,
    isSuccess: signInSuccess,
    timer,
    resendDisabled,
    t,
  }
}
