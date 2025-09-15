import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetPromoItemsInfiniteQuery } from '@services/redux/features/user/userApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'
import { PromoScreenRouteProp } from './PromoScreen'

interface Props {
  navigation: NavigationProp<ParamListBase>
  route: PromoScreenRouteProp
}

export const usePromoScreenpresenter = ({ navigation, route }: Props) => {
  const { slug, title, sortBy, limit } = route.params
  const authState = useSelector((state: RootState) => state.auth)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  const {
    data,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    refetch: storeRefetch,
  } = useGetPromoItemsInfiniteQuery(
    {
      limit,
      slug,
      sortBy,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  )

  // Combine les pages de résultats
  const storeData = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data])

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
    navigation.setOptions({
      title,
    })
  }, [])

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
