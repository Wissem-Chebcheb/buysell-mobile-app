import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetTopStoreOffersInfiniteQuery } from '@services/redux/features/product/productApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'

interface Props {
  navigation: NavigationProp<ParamListBase>
  storeId: string
  storeName: string
}

export const useTopStoreProductScreenpresenter = ({
  navigation,
  storeName,
  storeId,
}: Props) => {
  const authState = useSelector((state: RootState) => state.auth)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  const {
    data,
    isLoading,
    isFetching: productIsFetching,
    fetchNextPage,
    hasNextPage,
    refetch,
  } = useGetTopStoreOffersInfiniteQuery(
    { storeId, limit: 6 },
    { refetchOnMountOrArgChange: true, skip: !storeId }
  )

  // Combine les pages de résultats
  const productData = useMemo(() => data?.pages.flatMap((page) => page.offers) ?? [], [data])

  const loadMore = () => {
    if (!isLoading && !productIsFetching && hasNextPage) {
      fetchNextPage()
    }
  }

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )

  useLayoutEffect(() => {
    if (storeName) {
      navigation.setOptions({
        title: storeName,
      })
    }
  }, [storeName])

  return {
    productData,
    productIsLoading: isLoading && !data,
    productIsFetching,
    productRefetch: refetch,
    productLoadMore: loadMore,
    loggedin: authState.loggedin,
    guestSheetRef,
    snapPoints,
  }
}
