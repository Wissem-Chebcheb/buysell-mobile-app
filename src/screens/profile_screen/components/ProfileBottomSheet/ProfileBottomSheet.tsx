/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { View, StyleSheet } from 'react-native'
import { TouchableOpacity } from '@gorhom/bottom-sheet'
import { ProfileBottomSheetProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { Avatar } from 'react-native-paper'
import userProfile from '@assets/png/user.png'
import Config from 'react-native-config'
import { useAppSelector } from '@services/redux/hooks'
import Toast from 'react-native-toast-message'
import i18next, { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const ProfileBottomSheet = ({
  data,
  bottomSheetRef,
  snapPoints,
  navigation,
  dispatch,
  setIsSeller,
}: ProfileBottomSheetProps) => {
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState?.data?.seller
  const picture = isSeller?.profilePath
  const lang: 'fr' | 'ar' | 'en' = i18next.language as 'fr' | 'ar' | 'en'
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View style={styles.bottomSheetContainer}>
        <View style={{ gap: 10 }}>
          <Body.B14 color={colors.disabled} text={t('profile.person_account')} />
          <TouchableOpacity
            onPress={() => {
              dispatch(setIsSeller({ isSeller: false }))
              Toast.show({
                type: 'success',
                text1: "Passer a l'éspace client ...",
                visibilityTime: 4000,
                onPress: () => Toast.hide(),
                swipeable: false,
              })
            }}
            style={[styles.card, { flexDirection: lang === 'ar' ? 'row-reverse' : 'row' }]}
          >
            <Avatar.Text
              size={32}
              label={`${data?.lastName?.[0]}${data?.firstName?.[0]}`.toUpperCase()}
              labelStyle={{ fontSize: 14, fontFamily: 'Inter-Regular', lineHeight: 24 }}
            />
            <Body.B14
              textAlign={lang === 'ar' ? 'right' : 'left'}
              color={colors.drak}
              text={data?.lastName?.toUpperCase() + ' ' + data?.firstName}
            />
          </TouchableOpacity>
        </View>
        <View style={{ gap: 5 }}>
          <Body.B14
            textAlign={lang === 'ar' ? 'right' : 'left'}
            color={colors.disabled}
            text={t('profile.prof_account')}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate('StoreSellerDetail')}
            style={[styles.card, { flexDirection: lang === 'ar' ? 'row-reverse' : 'row' }]}
          >
            <Avatar.Image
              size={32}
              style={{ backgroundColor: 'transparent' }}
              source={picture ? { uri: `${Config.BASE_URL}/${picture}` } : userProfile}
            />

            <Body.B14 color={colors.drak} text={isSeller?.name ?? ''} />
          </TouchableOpacity>
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default ProfileBottomSheet

const styles = StyleSheet.create({
  bottomSheetContainer: {
    padding: 16,
    flex: 1,
    gap: 20,
    width: '100%',
  },
  card: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderColor: colors.tagBorders,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    gap: 5,
  },
})
