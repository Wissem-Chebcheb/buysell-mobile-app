/* eslint-disable @typescript-eslint/no-explicit-any */
import { EventListenerCallback, useFocusEffect } from '@react-navigation/native'
import { useAppDispatch } from '@services/redux/hooks'
import { useAuthStore } from '@services/zustand/authStore'
import { useOverlayStore } from '@services/zustand/overlayStore'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { BottomTabNavigationEventMap } from '@react-navigation/bottom-tabs'
import BottomSheet from '@gorhom/bottom-sheet'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import { t } from 'i18next'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import { checkAuthAndRedirect } from '@utils/general'
import { Linking } from 'react-native'
import i18n from '@i18n/i18n.config'

import { useGetHomePageQuery } from '@services/redux/features/home/homeApi'
import { HomeScreenProps, OptionStoreProps, TagType } from '@Types/global.types'
export const optionsStore: OptionStoreProps[] = [
  { title: t('common.Enterprise'), value: 'enterprise' },
  { title: t('common.Artisan'), value: 'artisan' },
  { title: t('common.particular'), value: 'particular' },
  { title: t('common.Auto-entrepreneur'), value: 'auto-entrepreneur' },
]
export const optionsEtat = [
  { id: 1, title: 'Neuf' },
  { id: 2, title: 'Utilisé' },
  { id: 3, title: 'Comme neuf' },
]
const heightSnapPoint = '85%'
export const useHomeScreenPresenter = ({ navigation }: HomeScreenProps) => {
  const {
    data: dataHomePage,
    isLoading,
    isFetching,
    refetch: refetchHomePage,
    error,
  } = useGetHomePageQuery()
  const loadingSection = isLoading || isFetching
  const [refetchGlobal, setRefetchGlobal] = useState(false)
  const [activeTag, setActiveTag] = useState<TagType>(null)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])
  const snapPoints = useMemo(() => ['40%'], [])
  const { loggedin, connected } = useSelector((state: RootState) => state.auth)
  const { modal } = useOverlayStore()
  const { user } = useAuthStore()
  const dispatcher = useAppDispatch()
  const logoutBottomSheetRef = useRef<BottomSheet>(null)

  useEffect(() => {
    handleRefetch()
  }, [activeTag])
  const handleRefetch = useCallback(async () => {
    // await productRefetch()
    // await storeArtisanRefetch()
    // await storeAutoEntrepreneurRefetch()
    setRefetchGlobal((prev) => !prev)
    await refetchHomePage()
    // await storeEnterpriseRefetch()
  }, [refetchHomePage])

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        await refetchHomePage()
        // await storeEnterpriseRefetch()
      }
      fetchData()
      setRefetchGlobal((prev) => !prev)
      const listener: EventListenerCallback<BottomTabNavigationEventMap, 'tabPress'> = (e) => {
        e.preventDefault()
        setActiveTag(null)
        handleRefetch()
      }

      const unsubscribe = navigation.addListener('tabPress', listener)

      return unsubscribe
    }, [navigation, i18n.language])
  )
  const handleAuth = () => {
    return checkAuthAndRedirect(logoutBottomSheetRef, loggedin)
  }
  useEffect(() => {
    const handleDeepLink = ({ url }: { url: string }) => {
      if (url) {
        const route = url.replace(/.*?:\/\//g, '')
        const parts = route.split('/')
        const routeName = parts[0]
        const id = parts[1]

        if (routeName === 'stream') {
          navigation.navigate('Stream', { offerId: id })
        }
      }
    }
    const subscription = Linking.addEventListener('url', handleDeepLink)
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url })
    })

    return () => {
      subscription.remove()
    }
  }, [])
  const handleTagPress = (tag: TagType) => {
    setActiveTag(tag)
  }
  return {
    handleAuth,
    setFilterData,
    dispatcher,
    user,
    modal,
    activeTag,
    setActiveTag,
    bottomSheetRef,
    filterSnapPoints,
    loggedin,
    logoutBottomSheetRef,
    snapPoints,
    connected,
    dataHomePage,
    loadingSection,
    handleTagPress,
    handleRefetch,
    refetchGlobal,
  }
}
