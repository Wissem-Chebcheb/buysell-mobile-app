/* eslint-disable no-empty-pattern */
/* eslint-disable @typescript-eslint/no-empty-interface */

import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { View, ActivityIndicator, BackHandler, Alert } from 'react-native'
import colors from '@colors'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import messaging from '@react-native-firebase/messaging'
import MainNavigator from '@navigation/MainNav'
import LoginNavigator from '@navigation/LoginNav'
import SellerNavigator from '@navigation/SellerNav'
import { setFmcToken } from '@services/redux/features/auth/authSlice'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import Offline from '@components/Offline/Offline'
import { useEffect } from 'react'
import { showNotification } from '../../../notifeeConfig'
import { useAlerts } from '@hooks/useAlerts'
import { findMatchingNotification, redirectPushNotification } from '@utils/general'
import { NavigationContainerRefWithCurrent } from '@react-navigation/native'
import { addNotification } from '@services/redux/features/user/userSlice'
import notifee, { EventType } from '@notifee/react-native'
import useDoubleBackPressExit from '@hooks/useDoubleBackPressExit'

export type AuthStackParamList = {
  app: undefined
  Main: undefined
  Login: undefined
}
const AuthStack = createNativeStackNavigator<AuthStackParamList>()

export default function AuthNavigator({
  navigationRef,
}: Readonly<{
  navigationRef?: NavigationContainerRefWithCurrent<ReactNavigation.RootParamList>
}>) {
  const authState = useAppSelector((state) => state.auth)
  const userState = useAppSelector((state) => state.user)
  const expiredTime = authState.tokens?.accessToken?.expiresIn
  const nowTime = Math.floor(Date.now() / 1000)

  const dispatch = useAppDispatch()
  const { isLoading: dataLoading } = useGetAllWilayasQuery({}, {})
  const { alertRefetch } = useAlerts()
  messaging()
    .getToken()
    .then((token) => {
      dispatch(setFmcToken({ fmcToken: token }))
    })

  useEffect(() => {
    // dispatch(clearNotifications())
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          redirectPushNotification({
            message: remoteMessage,
            navigationRef,
            isSeller: userState?.isSeller,
            dispatch,
          })
        }
      })

    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      alertRefetch()
      showNotification(remoteMessage?.notification?.title, remoteMessage?.notification?.body)
      dispatch(addNotification(remoteMessage))
    })
    notifee?.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS && detail.notification) {
        const matched = findMatchingNotification(detail, userState.notifications)
        matched &&
          redirectPushNotification({
            message: matched,
            navigationRef,
            isSeller: userState?.isSeller,
            dispatch,
          })
      }
    })
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      const matched = findMatchingNotification(detail, userState.notifications)
      matched &&
        redirectPushNotification({
          message: matched,
          navigationRef,
          isSeller: userState?.isSeller,
          dispatch,
        })
    })
    // messaging().onMessage(() => {})
    return () => {
      unsubscribe()
    }
  }, [userState.notifications])
  useDoubleBackPressExit()

  // useEffect(() => {
  //   const backAction = () => {
  //     const canGoBack = navigationRef && navigationRef?.canGoBack()
  //     if (canGoBack) {
  //       navigationRef?.goBack()
  //     } else {
  //       Alert.alert('Quitter', 'Voulez-vous vraiment quitter ?', [
  //         { text: 'Annuler', style: 'cancel' },
  //         { text: 'Quitter', onPress: () => BackHandler.exitApp() },
  //       ])
  //     }
  //     return true
  //   }

  //   const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)

  //   return () => backHandler.remove()
  // }, [])
  if (!authState.connected) {
    return <Offline />
  }
  if (dataLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  return (
    <View style={{ flex: 1 }}>
      <AuthStack.Navigator screenOptions={{ headerShown: false }}>
        {authState.tokens &&
        expiredTime &&
        nowTime <= expiredTime &&
        authState?.onBoarded &&
        authState?.loggedin &&
        userState ? (
          <AuthStack.Screen
            name="Main"
            component={
              userState?.isSeller && !userState?.data?.seller?.deletedAt
                ? SellerNavigator
                : MainNavigator
            }
          />
        ) : (
          <AuthStack.Screen name="Login" component={LoginNavigator} />
        )}
        <AuthStack.Screen name="app" component={AuthNavigator} />
      </AuthStack.Navigator>
    </View>
  )
}
