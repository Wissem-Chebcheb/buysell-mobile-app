/* eslint-disable @typescript-eslint/no-explicit-any */
import { useOverlayStore } from '@services/zustand/overlayStore'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import crashlytics from '@react-native-firebase/crashlytics'
import { useFocusEffect, useNavigationState } from '@react-navigation/native'
import { useAppSelector } from '@services/redux/hooks'
import { useDispatch } from 'react-redux'
import BottomSheet from '@gorhom/bottom-sheet'
import { View } from 'react-native'
import { useCopilot, walkthroughable } from 'react-native-copilot'

export const useProfileScreenPresenter = () => {
  const { modal, close } = useOverlayStore()

  crashlytics().log('Entering Profile Screen')
  const { start } = useCopilot()
  const WalkthroughableView = walkthroughable(View)

  const dispatch = useDispatch()
  const viewRef = useRef<View>(null)
  const userState = useAppSelector((state) => state.user)
  const { loggedin } = useAppSelector((state) => state.auth)
  const isSeller = userState?.isSeller
  const picture = userState?.data?.seller?.profilePath
  const profileBottomSheetRef = useRef<BottomSheet>(null)
  const logoutBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  crashlytics().log('Entering Profile Screen')

  // const shouldStart = useCallback(() => {
  //   return (data?.ownEnterprise || data?.artisan) && userState?.data?.seller
  // }, [userState])

  // useEffect(() => {
  //   if (shouldStart() && viewRef.current) {
  //     start()
  //   }
  // }, [shouldStart, isSeller])

  useFocusEffect(
    useCallback(() => {
      return () => {
        // Cleanup logic here (optional)
      }
    }, [isSeller])
  )
  const allowedRoutes = ['Home', 'Category', 'Favoris', 'Cart', 'Profile']

  const currentRouteName = useNavigationState((state) => state.routes[state.index]?.name)
  const AccessSeller = allowedRoutes.includes(currentRouteName)
  return {
    modal,
    close,
    dispatch,
    userState,
    profileBottomSheetRef,
    logoutBottomSheetRef,
    viewRef,
    WalkthroughableView,
    picture,
    isSeller,
    snapPoints,
    loggedin,
    AccessSeller,
    sellerType: userState.data?.seller?.type,
    sellerStatus: userState.data?.seller?.status,
  }
}
