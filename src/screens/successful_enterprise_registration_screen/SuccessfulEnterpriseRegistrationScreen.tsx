import { View } from 'react-native'
import styles from './style/index'
import SuccessfulContainer from '@components/successful_container'
import { t } from 'i18next'
import AppButton from '@components/basic/buttons/app_button'
import { setLoginStatus, setOnBoarded } from '@services/redux/features/auth/authSlice'
import useSuccessfulEnterpriseRegistrationScreenPresenter from './SuccessfulEnterpriseRegistrationScreen.presenter'
import { setIsSeller } from '@services/redux/features/user/userSlice'
import Toast from 'react-native-toast-message'
import { useAppSelector } from '@services/redux/hooks'
export default function SuccessfulEnterpriseRegistrationScreen({ route, navigation }: any) {
  const fromWithinProfile = route?.params?.fromWithinProfile
  const certify = route?.params?.certify

  const { dispatch } = useSuccessfulEnterpriseRegistrationScreenPresenter()
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  return (
    <View style={styles.SuccessfulEnterpriseRegistrationScreen}>
      <SuccessfulContainer
        successTitle={t('common.Congratulations')}
        successMessage={t('common.Congratulations_description')}
      />
      <AppButton
        style={styles.nextButton}
        textStyle={styles.nextButtonText}
        text={t('common.Start')}
        onPress={async () => {
          if (certify) {
            navigation.navigate('SellerTab')
          }
          // if (isSeller?.type !== 'particular') {
          //   navigation.navigate('SellerTab')
          // } else {
          // }
          if (fromWithinProfile) {
            navigation.navigate('Home')
            dispatch(setIsSeller({ isSeller: true }))
            Toast.show({
              type: 'success',
              text1: t('alerts.switch_seller'),
              visibilityTime: 4000,
              autoHide: true,
              onPress: () => Toast.hide(),
              swipeable: false,
            })
          } else {
            dispatch(
              setLoginStatus({
                loggedin: true,
              })
            )
            dispatch(setIsSeller({ isSeller: true }))
            dispatch(setOnBoarded({ onBoarded: true }))
            navigation.navigate('Home')
          }
        }}
      />
    </View>
  )
}
