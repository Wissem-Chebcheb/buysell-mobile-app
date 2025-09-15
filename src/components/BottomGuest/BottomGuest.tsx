import AppButton from '@components/basic/buttons/app_button'
import PrimaryButton from '@components/basic/buttons/primary_button'
import CustomBottomSheet from '@components/CustomBottomSheet'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { setRedirectPage } from '@services/redux/features/redirect/redirectApi'
import { useAppDispatch } from '@services/redux/hooks'
import { LogoutBottomSheetProps } from '@Types/global.types'
import { t } from 'i18next'
import { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
const BottomGuest = ({
  bottomSheetRef,
  navigation,
  snapPoints,
  params,
}: LogoutBottomSheetProps) => {
  const dispatcher = useAppDispatch()
  useEffect(() => {
    const currentRoute = navigation.getState().routes[navigation.getState().index]
    dispatcher(
      setRedirectPage({
        page: currentRoute.name !== 'Profile' ? currentRoute.name : 'Home',
        params,
      })
    )
  }, [dispatcher, navigation, params])
  useEffect(() => {
    const unsubscribe = navigation.addListener('state', (e) => {})

    return unsubscribe
  }, [navigation])
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
          gap: 15,
        }}
      >
        <Body.B16 text={t('common.login')} color={colors.goodBlack} fontWeight={'Bold'} />
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Body.B16 text={t('common.auth_desc')} color={colors.black} textAlign={'center'} />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('common.connect')}
            onPress={() => navigation.navigate('Welcome')}
          />
          <AppButton
            style={styles.backButton}
            textStyle={styles.backButtonText}
            text={t('common.Cancel')}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}
export default BottomGuest

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.mainColor,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.mainColor,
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
