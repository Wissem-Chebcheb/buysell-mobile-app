import { CompositeNavigationProp } from '@react-navigation/native'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '@navigation/AuthNav/AuthNavigator'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { useSignInMutation } from '@services/redux/features/auth/authApi'
import crashlytics from '@react-native-firebase/crashlytics'

export type OtpScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<LoginStackParamList, 'userRegistration'>,
  NativeStackNavigationProp<AuthStackParamList, 'app'>
>

export default function useSuccessfulOtpPresenter() {
  const dispatch = useAppDispatch()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [signInHook, userData] = useSignInMutation({
    fixedCacheKey: 'loginviaotp',
  })
  crashlytics().log('Entering OTP Success Screen')

  return {
    dispatch,
    userData,
  }
}
