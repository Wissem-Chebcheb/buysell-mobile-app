import PhoneNumberInput from '@components/basic/inputs/phone_number_input'
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import ModalOverlay from '@containers/modals/modaloverlay/ModalOverlay'
import { useWelcomeScreenPresenter } from './WelcomeScreen.presenter'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import AppTextInput from '@components/basic/inputs/app_text_input'
import ErrorModal from '@containers/modals/error_modal/ErrorModal'
import LanguageSelector from './components/LanguageSelector'
import AppButton from '@components/basic/buttons/app_button'
import ConnectButton from './components/ConnectButton'
import { WelcomeScreenProps } from '@Types/auth.types'
import Body from '@components/Text/Body'
import Google from '@toSvg/google.svg'
import styles from './style/index'
import { Formik } from 'formik'
import colors from '@colors'
import { version } from '../../../package.json'
import Animated, { FadeInUp } from 'react-native-reanimated'
import { wp } from '@utils/constants'

const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {
  const {
    signInChoice,
    SignInValidationSchema,
    EmailValidationSchema,
    initialValues,
    onSubmit,
    onGoogleConnect,
    isLoadingGoogle,
    onFacebookConnect,
    isLoadingFacebook,
    fmctoken,
    errorModalData,
    setErrorModalData,
    signInEmailPhoneLoading,
    onSwitchPhoneEmail,

    t,
  } = useWelcomeScreenPresenter({ navigation })
  const NODE_ENV = process.env.NODE_ENV
  const formatPhoneNumberForDisplay = (phoneNumber: any) => {
    const cleaned = phoneNumber.replace(/\D+/g, '')
    const match =
      cleaned.length == 10
        ? cleaned.match(/^(\d{4})(\d{2})(\d{2})(\d{2})$/)
        : cleaned.match(/^(\d{3})(\d{2})(\d{2})(\d{2})$/)
    if (match) {
      return [match[1], match[2], match[3], match[4]].filter(Boolean).join(' ')
    }
    return phoneNumber
  }
  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.WelcomeContainer}>
        <Formik
          validationSchema={
            signInChoice === 'phone' ? SignInValidationSchema : EmailValidationSchema
          }
          initialValues={initialValues}
          onSubmit={onSubmit}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <View style={styles.WelcomeScreen}>
              <View style={styles.titleContainer}>
                <Animated.Text entering={FadeInUp.delay(100).springify().damping(10)}>
                  <Body.B20
                    text={t('common.welcome_title')}
                    textAlign="center"
                    fontWeight={'Bold'}
                    color={colors.goodDark}
                  />
                </Animated.Text>
              </View>
              <View style={styles.controlsContainer}>
                <View style={{ gap: 20 }}>
                  {signInChoice === 'phone' ? (
                    <View>
                      <PhoneNumberInput
                        editable
                        inputProps={{
                          placeholder: t('common.phone_number_placeholder'),
                          keyboardType: 'phone-pad',
                          maxLength: values.phoneNumber?.trim()?.startsWith('0') ? 13 : 12,
                          onChangeText: (text) => {
                            handleChange('phoneNumber')(text.replace(/\D/g, ''))
                          },
                          onBlur: handleBlur('phoneNumber'),
                          value: formatPhoneNumberForDisplay(values.phoneNumber),
                        }}
                        error={
                          errors.phoneNumber && touched.phoneNumber
                            ? errors.phoneNumber
                            : undefined
                        }
                      />
                    </View>
                  ) : (
                    <AppTextInput
                      icon={<MaterialIcons name="mail-outline" size={28} color={'gray'} />}
                      error={errors.email && touched.email ? errors.email : undefined}
                      containerStyle={styles.emailInputContainer}
                      inputStyle={styles.emailInput}
                      inputProps={{
                        onChangeText: handleChange('email'),
                        onBlur: () => {
                          values.email = values?.email?.trimStart().trimEnd()
                          handleBlur('email')
                        },
                        value: values?.email?.trimStart().trimEnd(),
                        placeholder: t('common.email_placeholder'),
                        placeholderTextColor: 'gray',
                      }}
                    />
                  )}
                  {/* Mettre recaptch */}
                  <View>
                    <AppButton
                      loading={signInEmailPhoneLoading}
                      text={t('common.connect')}
                      backgroundColor={colors.secondary}
                      onPress={handleSubmit}
                      style={styles.connectButton}
                      textStyle={styles.connectButtonText}
                    />
                  </View>
                </View>

                <View style={styles.orContainer}>
                  <View style={styles.divider} />
                  <Text style={styles.orText}>{t('common.or')}</Text>
                  <View style={styles.divider} />
                </View>

                <View>
                  <ConnectButton
                    icon={
                      signInChoice === 'email' ? (
                        <MaterialIcons name="phone" size={24} color={colors.borders} />
                      ) : (
                        <MaterialIcons name="mail-outline" size={24} color={colors.borders} />
                      )
                    }
                    title={
                      signInChoice === 'email'
                        ? t('common.use_a_phone_number')
                        : t('common.use_a_mail_address')
                    }
                    loading={signInEmailPhoneLoading}
                    onPress={onSwitchPhoneEmail}
                  />
                </View>
                <View>
                  <ConnectButton
                    icon={<Google scaleX={1} scaleY={1} />}
                    title={t('common.continue_with') + ' Google'}
                    loading={isLoadingGoogle}
                    onPress={onGoogleConnect}
                  />
                </View>
                {/* <View
                      entering={FadeInUp.delay(600).duration(700).springify().damping(12)}
                    >
                      <ConnectButton
                        icon={
                          <MaterialCommunityIcons
                            name="facebook"
                            size={24}
                            color={colors.coldBlue}
                          />
                        }
                        title={t('common.continue_with') + ' Facebook'}
                        loading={isLoadingFacebook}
                        onPress={onFacebookConnect}
                      />
                    </View> */}
              </View>
            </View>
          )}
        </Formik>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: wp(5),
            paddingVertical: 16,
          }}
        >
          <LanguageSelector />
          <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.navigate('TermCondition')}>
              <Body.B12 text={t('common.conf')} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('TermCondition', { termes: true })}
            >
              <Body.B12 text={t('common.termes')} />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={{ flexDirection: 'column', alignSelf: 'flex-end', paddingHorizontal: 24 }}
        >
          {NODE_ENV === 'development' && (
            <Text style={{ color: colors.black }}>version: {version}</Text>
          )}
        </View>
      </View>
      <ModalOverlay
        visible={errorModalData?.open}
        modalProps={{ style: styles.modalContainer }}
        close={() => {
          setErrorModalData({
            error: '',
            open: false,
          })
        }}
      >
        <ErrorModal
          error={errorModalData?.error as string}
          close={() => {
            setErrorModalData({
              error: '',
              open: false,
            })
          }}
        />
      </ModalOverlay>
    </ScrollView>
  )
}

export default WelcomeScreen
