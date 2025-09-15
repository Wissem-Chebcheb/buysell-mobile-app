/* eslint-disable no-empty-pattern */
/* eslint-disable @typescript-eslint/no-empty-interface */

import colors from '@config/colors'
import MainNavigator from '@navigation/MainNav'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import EmailSignInScreen from '@screens/email_sign_in'
import OtpScreen from '@screens/otp_screen'
import ProfileChoiceScreen from '@screens/profile_choise_screen'
import SellerRegistrationScreen from '@screens/SellerRegistrationScreen'
import SuccessfulEnterpriseRegistrationScreen from '@screens/successful_enterprise_registration_screen'
import SuccessfulOtp from '@screens/successful_otp'
import TermConditionScreen from '@screens/TermConditionScreen'
import UserInfoRegistration from '@screens/user_info_registration'
import VendorTypeSelectionScreen from '@screens/vendor_type_selection_screen'
import WelcomeScreen from '@screens/welcome_screen'
import { LoginStackParamList } from '@Types/auth.types'
import { t } from 'i18next'

const MainStack = createNativeStackNavigator<LoginStackParamList>()

export default function LoginNavigator() {
  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
      <MainStack.Screen name="main" component={MainNavigator} />
      <MainStack.Screen
        name="Welcome"
        options={{ headerShown: false, title: '' }}
        component={WelcomeScreen}
      />
      <MainStack.Screen name="EmailSignIn" component={EmailSignInScreen} />
      <MainStack.Screen name="SuccessfulOtp" component={SuccessfulOtp} />
      <MainStack.Screen name="userRegistration" component={UserInfoRegistration} />
      <MainStack.Screen
        name="profileChoice"
        options={{
          headerShown: true,
          headerBackTitleVisible: false,
          title: t('profile.personnal_info'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        component={ProfileChoiceScreen}
      />
      <MainStack.Screen
        name="Otp"
        options={{
          headerShown: true,
          headerBackTitleVisible: true,
          title: t('common.login'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        component={OtpScreen}
      />
      <MainStack.Screen
        name="vendorTypeSelection"
        options={{
          headerShown: true,
          headerBackTitleVisible: false,
          title: t('common.choose_profile_title'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        component={VendorTypeSelectionScreen}
      />
      <MainStack.Screen
        options={{
          headerShown: true,
          headerBackTitleVisible: false,
          title: t('profile.choose_type'),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
        name="SellerRegistration"
        component={SellerRegistrationScreen}
      />
      <MainStack.Screen
        name="SuccessfulEnterpriseRegistration"
        component={SuccessfulEnterpriseRegistrationScreen}
      />

      <MainStack.Screen
        name="TermCondition"
        component={TermConditionScreen}
        options={{
          headerBackTitleVisible: false,
          title: t("common.terms_and_conditions"),
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.drak,
          headerTitleStyle: {
            fontSize: 16,
            fontFamily: 'Inter-Bold',
          },
        }}
      />
    </MainStack.Navigator>
  )
}
