/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import { LogoutBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { logOut } from '@services/api/firebaseApi'
import { logout } from '@services/redux/features/auth/authSlice'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { setIsSeller, userLogout } from '@services/redux/features/user/userSlice'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const LogoutBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  navigation,
}: LogoutBottomSheetProps) => {
  const dispatcher = useAppDispatch()
  const { data } = useAppSelector((state) => state.user)
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
        }}
      >
        <Body.B16 text={t('profile.logout')} color={colors.goodBlack} fontWeight={'Bold'} />
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Body.B16
            text={'Êtes-vous sûr de vouloir vous déconnecter de votre compte BuySell ?'}
            color={colors.black}
            textAlign={'center'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <AppButton
            text={t('profile.logout')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={async () => {
              dispatcher(logout())
              if (data) {
                dispatcher(userLogout())
                await logOut()
                dispatcher(setIsSeller({ isSeller: true }))
                navigation.navigate('HomeTab')
                dispatcher(logout())
              }
              bottomSheetRef?.current?.close()
              navigation.navigate('Login', { screen: 'main' })
            }}
          />
          <PrimaryButton
            text="Annuler"
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default LogoutBottomSheet

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.notificationColor,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.notificationColor,
  },

  bottomSheetContainer: {
    flex: 1,
    gap: 30,
    width: '100%',
  },
  gap20: {
    gap: 20,
  },
  gap10: {
    gap: 10,
  },
})
