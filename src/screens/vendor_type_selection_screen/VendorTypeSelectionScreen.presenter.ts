import { BackHandler } from 'react-native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { useEffect } from 'react'
import crashlytics from '@react-native-firebase/crashlytics'
import { useAppSelector } from '@services/redux/hooks'
import { exit } from '@utils/general'

export type OtpScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'vendorTypeSelection'
>

interface VendorTypeSelectionScreenProps {
  navigation: OtpScreenNavigationProp
}
export default function useVendorTypeSelectionScreenPresenter({
  navigation,
}: VendorTypeSelectionScreenProps) {
  const { loggedin } = useAppSelector((state) => state.auth)
  const userState = useAppSelector((state) => state.user)
  const backToChooseProfile = useAppSelector((state) => state.redirect.chooseProfile)
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (backToChooseProfile && !userState.data) {
        e.preventDefault()
        navigation.navigate('profileChoice')
      }
    })

    return unsubscribe
  }, [navigation, backToChooseProfile])

  crashlytics().log('Entering vendorTypeSelection Screen')
  useEffect(() => {
    const backAction = () => {
      exit(navigation)
      return true
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)

    return () => backHandler.remove()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return { loggedin }
}
