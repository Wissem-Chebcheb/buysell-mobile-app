/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { useAppSelector } from '@services/redux/hooks'
import { useDispatch } from 'react-redux'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import { setIsSeller } from '@services/redux/features/user/userSlice'
import colors from '@config/colors'
import { Pressable } from 'react-native'
import { Avatar } from 'react-native-paper'
import Toast from 'react-native-toast-message'
import { t } from 'i18next'
const Seller = () => {
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState?.data?.seller
  const dispatch = useDispatch()

  const navigation = useNavigation<NavigationProp<MainStackParamList>>()
  const getNameOfUser = () => {
    if (userState?.data?.lastName) {
      return `${userState?.data?.lastName?.[0]}${userState?.data?.firstName?.[0]}`.toUpperCase()
    }
    if (userState?.data?.name) {
      return `${userState?.data?.name?.[0]}`.toUpperCase()
    }
    return `${isSeller?.owner?.lastName?.[0]}${isSeller?.owner?.firstName?.[0]}`.toUpperCase()
  }
  return (
    <Pressable
      onPress={() => navigation.navigate('Profile')}
      onLongPress={() => {
        if (isSeller) {
          dispatch(setIsSeller({ isSeller: true }))
          Toast.show({
            type: 'success',
            text1: t('copilot.seller'),
            visibilityTime: 4000,
          })
        }
      }}
    >
      <Avatar.Text
        style={{ backgroundColor: colors.purpleColor }}
        label={getNameOfUser()}
        size={24}
      />
    </Pressable>
  )
}

export default Seller
