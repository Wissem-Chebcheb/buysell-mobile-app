import { View } from 'react-native'
import styles from './style/index'
import SuccessfulContainer from '@components/successful_container'
import { t } from 'i18next'
import AppButton from '@components/basic/buttons/app_button'
import { CompositeNavigationProp } from '@react-navigation/native'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '@navigation/AuthNav/AuthNavigator'
import { login } from '@services/redux/features/auth/authSlice'
import useSuccessfulOtpPresenter from './SuccessfulOtp.presenter'
import { setIsSeller, setUser } from '@services/redux/features/user/userSlice'
import { useAppSelector } from '@services/redux/hooks'

export type OtpScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<LoginStackParamList, 'userRegistration'>,
  NativeStackNavigationProp<AuthStackParamList, 'app'>
>

interface SuccessfulOtpProps {
  navigation: OtpScreenNavigationProp
  route: any
}
export default function SuccessfulOtp({ navigation, route }: Readonly<SuccessfulOtpProps>) {
  const { dispatch } = useSuccessfulOtpPresenter()
  const userData = route?.params
  const { targetPage, params } = useAppSelector((state) => state.redirect)
  return (
    <View style={styles.SuccessfulOtp}>
      <SuccessfulContainer
        successTitle={t('common.OTP_successfully_verified_title')}
        successMessage={t('common.OTP_successfully_verified_message')}
      />
      <AppButton
        style={styles.nextButton}
        textStyle={styles.nextButtonText}
        text={t('common.next')}
        onPress={async () => {
          if (userData && userData.data?.user?.onBoarded) {
            if (userData.data.user.seller) {
              dispatch(setIsSeller({ isSeller: true }))
            }
            dispatch(
              login({
                onBoarded: true,
                tokens: userData.data?.tokens,
                loggedin: true,
              })
            )
            navigation.navigate(targetPage ?? 'main', params)
            dispatch(
              setUser({
                user: userData.data?.user,
              })
            )
          } else if (userData) {
            if (userData?.data?.user?.seller) {
              dispatch(setIsSeller({ isSeller: true }))
            }
            dispatch(
              login({
                onBoarded: userData.data?.user?.onBoarded,
                loggedin: true,
                tokens: userData.data?.tokens ?? null,
              })
            )
            dispatch(
              setUser({
                user: userData.data?.user ?? null,
              })
            )
            navigation.navigate('userRegistration')
          } else {
            navigation.navigate('Login')
          }
        }}
      />
    </View>
  )
}
