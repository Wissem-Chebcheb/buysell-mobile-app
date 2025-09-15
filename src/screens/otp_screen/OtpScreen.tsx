import { Keyboard, Text, View } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'
import { t } from 'i18next'
import { OtpInput } from 'react-native-otp-entry'
import AppButton from '@components/basic/buttons/app_button'
import ViewHeading from '@components/view_heading'
import { LoginStackParamList } from '@Types/auth.types'
import useOtpScreenPresenter from './OtpScreen.presenter'
import { ActivityIndicator } from 'react-native-paper'
import colors from '@config/colors'
import ModalOverlay from '@components/containers/modals/modaloverlay/ModalOverlay'
import ErrorModal from '@components/containers/modals/error_modal/ErrorModal'
import React, { useRef } from 'react'
import { RouteProp, useRoute } from '@react-navigation/native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type OTPRouteProp = RouteProp<LoginStackParamList, 'Otp'>
export type OtpScreenNavigationProp = NativeStackScreenProps<LoginStackParamList, 'Otp'>

export default function OtpScreen({
  navigation,
}: {
  navigation: OtpScreenNavigationProp['navigation']
}) {
  const route = useRoute<OTPRouteProp>()
  const email = route.params?.email
  const phoneNumber = route.params?.phoneNumber
  const {
    signInLoading,
    timeLeft,
    errorModalData,
    setErrorModalData,
    isButtonVisible,
    setIsButtonVisible,
    setTimeLeft,
    handleValidationNumber,
    handleChangeOtpCode,
    resendRequest,
    otpCode,
  } = useOtpScreenPresenter({ phoneNumber, navigation, email })
  const otpref = useRef(null)
  return (
    <React.Fragment>
      <View style={styles.OtpScreen}>
        <View style={styles.headContainer}>
          <ViewHeading
            text={
              phoneNumber
                ? t('common.OTP_verification_title')
                : t('common.OTP_verification_email')
            }
          />
          {signInLoading ? (
            <ActivityIndicator color={colors.primary} size={50} />
          ) : (
            <OtpInput
              ref={otpref}
              numberOfDigits={6}
              focusColor="green"
              focusStickBlinkingDuration={500}
              onTextChange={(text: string) => {
                const onlyDigits = text.replace(/[^0-9]/g, '')
                handleChangeOtpCode(onlyDigits)
              }}
              onFilled={async (text: string) => {
                Keyboard.dismiss
                await handleValidationNumber(text)
              }}
              autoFocus={true}
              textInputProps={{
                inputMode: 'numeric',
                value: otpCode.replace(/\D/g, ''),
                textContentType: 'oneTimeCode',
                keyboardType: 'number-pad',
                autoComplete: 'sms-otp',
              }}
              theme={{
                containerStyle: styles.OtpInputContainer,
                inputsContainerStyle: styles.OtpInputInputsContainer,
                pinCodeContainerStyle: styles.OtpInputPinCodeContainer,
                pinCodeTextStyle: styles.OtpInputPinCodeText,
                focusStickStyle: styles.OtpInputFocusStick,
                focusedPinCodeContainerStyle: styles.OtpInputActivePinCodeContainer,
              }}
            />
          )}
          {/* OTP_description_first_part_email */}
          <AppText
            style={styles.descriptionText}
            text={
              phoneNumber
                ? `${t('common.OTP_sent_sms', { phoneNbr: phoneNumber.padStart(10, '0') })}`
                : `${t('common.OTP_sent_mail', { email })}`
            }
          />
        </View>
        <View style={styles.footContainer}>
          <AppText style={styles.footText} text={t('common.OTP_reception_question')} />
          {isButtonVisible ? (
            <AppButton
              style={styles.footButton}
              textStyle={styles.footButtonText}
              text={t('common.OTP_resend_code')}
              onPress={() => {
                setIsButtonVisible(false)
                setTimeLeft(60)
                resendRequest()
              }}
            />
          ) : (
            <Text style={styles.timerText}>
              {t('common.OTP_resend_code')} 0:{timeLeft}
            </Text>
          )}
        </View>
      </View>
      <ModalOverlay
        visible={errorModalData?.open}
        modalProps={{
          style: {
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'transparent',
            height: '100%',
            width: '100%',
          },
        }}
        // eslint-disable-next-line react/no-children-prop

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
    </React.Fragment>
  )
}
