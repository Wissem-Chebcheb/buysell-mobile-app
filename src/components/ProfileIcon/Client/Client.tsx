/* eslint-disable @typescript-eslint/no-explicit-any */
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { useAppSelector } from '@services/redux/hooks'
import { MainStackParamList } from '@Types/global.types'
import React, { useState } from 'react'
import { CopilotStep } from 'react-native-copilot'
import Config from 'react-native-config'
import Toast from 'react-native-toast-message'
import { useDispatch } from 'react-redux'
import { setIsSeller } from '@services/redux/features/user/userSlice'
import colors from '@config/colors'
import userProfile from '@assets/png/user.png'
import { t } from 'i18next'
import { ActivityIndicator, Image } from 'react-native'

const Client = ({
  focused,
  color,
  WalkthroughableView,
}: {
  focused: boolean
  color: string
  WalkthroughableView: any
}) => {
  const userState = useAppSelector((state) => state.user)
  const seller = userState?.data?.seller
  const picture = seller?.profilePath
  const dispatch = useDispatch()
  const navigation = useNavigation<NavigationProp<MainStackParamList>>()
  const [loading, setLoading] = useState(true)
  return (
    <CopilotStep text={t('copilot.text')} order={2} name="second">
      <WalkthroughableView
        onPress={() => navigation.navigate('Profile')}
        onLongPress={() => {
          dispatch(setIsSeller({ isSeller: false }))
          Toast.show({
            type: 'success',
            text1: t('copilot.title'),
            visibilityTime: 4000,
          })
        }}
        style={{
          borderRadius: 50,
          borderWidth: focused ? 2 : 1,
          borderColor: focused ? color : colors.tagBorders,
        }}
      >
        {!loading && (
          <ActivityIndicator style={{ position: 'absolute', top: '10%', left: '5%' }} />
        )}
        <Image
          style={{ width: 24, height: 24, borderRadius: 15 }}
          onLoadEnd={() => setLoading(false)}
          source={picture ? { uri: `${Config.BASE_URL}/${picture}` } : userProfile}
        />
      </WalkthroughableView>
    </CopilotStep>
  )
}

export default Client
