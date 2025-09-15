import { View } from 'react-native'
import styles from './style/index'
import ViewHeading from '@components/view_heading'
import { t } from 'i18next'
import CardOption from '@components/card_option'
import ClientLogo from '@toSvg/client_logo.svg'
import VendeurLogo from '@toSvg/vendeur_logo.svg'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { login } from '@services/redux/features/auth/authSlice'
import useProfileChoiceScreenPresenter from './ProfileChoiceScreen.presenter'

export type OtpScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'vendorTypeSelection',
  'Home'
>

interface ProfileChoiceScreenProps {
  navigation: OtpScreenNavigationProp
}
export default function ProfileChoiceScreen({
  navigation,
}: Readonly<ProfileChoiceScreenProps>) {
  const { dispatch, tokens, updateTypeUser } = useProfileChoiceScreenPresenter({ navigation })
  return (
    <View style={styles.ProfileChoiceScreen}>
      <ViewHeading text={t('common.choose_profile_title')} />
      <View style={styles.cardsContainer}>
        <CardOption
          Logo={<ClientLogo width={90} height={90} />}
          title={t('common.Client')}
          description={t('common.Client_description')}
          onPress={async () => {
            const resp = await updateTypeUser(false)
            dispatch(
              login({
                tokens: tokens,
                onBoarded: true,
                loggedin: true,
              })
            )
            navigation.navigate('Home')
          }}
        />
        <CardOption
          Logo={<VendeurLogo width={90} height={90} />}
          title={t('common.Vendor')}
          description={t('common.Vendor_description')}
          onPress={async () => {
            await updateTypeUser(true)
            navigation.navigate('vendorTypeSelection')
          }}
        />
      </View>
    </View>
  )
}
