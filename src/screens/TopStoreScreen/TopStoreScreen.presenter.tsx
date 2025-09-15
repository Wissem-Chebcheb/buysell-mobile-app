import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetTopStoresByTypeInfiniteQuery } from '@services/redux/features/user/userApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'
import { TopStoreScreenRouteProp } from './TopStoreScreen'
import { t } from 'i18next'

interface Props {
  navigation: NavigationProp<ParamListBase>
  route: TopStoreScreenRouteProp
}

export const useTopStoreScreenpresenter = ({ navigation, route }: Props) => {
  const { category, activity, subCategory, type } = route.params
  const authState = useSelector((state: RootState) => state.auth)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  const title = {
    enterprise: 'top_store',
    artisan: 'top_artisans',
    'auto-entrepreneur': 'top_auto-entrepreneurs',
    particular: 'top_store',
  }[type]

  const {
    data,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    refetch: storeRefetch,
  } = useGetTopStoresByTypeInfiniteQuery(
    {
      type,
      limit: 6,
      category,
      activity,
      subCategory,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  )

  // Combine les pages de résultats
  const storeData = useMemo(() => data?.pages.flatMap((page) => page.stores) ?? [], [data])

  const loadMore = () => {
    if (!isFetching && hasNextPage) {
      fetchNextPage()
    }
  }

  useFocusEffect(
    useCallback(() => {
      storeRefetch()
    }, [])
  )

  useLayoutEffect(() => {
    if (type) {
      navigation.setOptions({
        title: t(`home.${title}`),
      })
    }
  }, [type])

  return {
    storeData,
    isLoading: isLoading && !data,
    isFetching,
    storeRefetch,
    loadMore,
    loggedin: authState.loggedin,
    guestSheetRef,
    snapPoints,
  }
}
