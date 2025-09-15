import { OtpScreenNavigationProp } from '@Types/auth.types'
import { TouchableOpacity, View } from 'react-native'
import styles from './styles'
import AppText from '@components/basic/app_text'
import Email_Sending_Animation from '@toSvg/buysell-email-send-animation.json'
import LottieView from 'lottie-react-native'
import AppButton from '@components/basic/buttons/app_button'
import useEmailSignInScreenPresenter from './EmailSignInScreen.presenter'
import Body from '@components/Text/Body'
import colors from '@config/colors'

interface EmailSignInScreenProps {
  navigation: OtpScreenNavigationProp
  route: any
}

export default function EmailSignInScreen({
  navigation,
  route,
}: Readonly<EmailSignInScreenProps>) {
  const { t, onClickingOpenTheMailApp, resendDisabled, onChoosingToResentEmail, timer } =
    useEmailSignInScreenPresenter({ navigation, route })
  return (
    <View style={styles.EmailSignInScreen}>
      <LottieView
        source={Email_Sending_Animation}
        autoPlay
        loop={true}
        speed={0.6}
        style={{ width: '100%', height: 250 }}
      />

      <Body.B30
        text={t('common.check_your_email')}
        textAlign="center"
        color={colors.drak}
        fontWeight="Bold"
      />
      <View style={styles.contentContainer}>
        <Body.B16
          text={t(`common.check_your_email_help`)}
          textAlign="center"
          color={colors.drak}
          fontWeight="Regular"
        />
        <Body.B16
          text={t(`${route?.params?.email}`)}
          textAlign="center"
          color={colors.drak}
          fontWeight="Bold"
        />
      </View>
      <AppButton
        onPress={onClickingOpenTheMailApp}
        style={styles.button}
        textStyle={{
          textAlign: 'center',
        }}
        text={t('common.open_mail_app')}
      />
      <View
        style={{
          marginTop: 100,
        }}
      >
        <Body.B16
          text={t('common.no_email_received')}
          color={colors.black}
          textAlign="center"
          style={{ marginTop: 10 }}
        />
        <TouchableOpacity disabled={resendDisabled} onPress={onChoosingToResentEmail}>
          <AppText
            style={[styles.resendEmail, { opacity: resendDisabled ? 0.5 : 1 }]}
            text={t('common.click_to_resend_email')}
          />
        </TouchableOpacity>
        {resendDisabled && (
          <AppText
            style={{ textAlign: 'center', marginTop: 2 }}
            text={t('common.resend_available_in') + ` ${timer}`}
          />
        )}
      </View>
    </View>
  )
}
