import { useCallback, useMemo, useRef } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetTopOffersInfiniteQuery } from '@services/redux/features/product/productApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'
import { TopProductScreenRouteProp } from './TopProductScreen'

interface Props {
  navigation: NavigationProp<ParamListBase>
  route: TopProductScreenRouteProp
}

export const useTopProductScreenpresenter = ({ route }: Props) => {
  const { category, activity, subCategory } = route.params
  const authState = useSelector((state: RootState) => state.auth)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  const {
    data,
    isLoading,
    isFetching: productIsFetching,
    fetchNextPage,
    hasNextPage,
    refetch: productRefetch,
  } = useGetTopOffersInfiniteQuery(
    {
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
  const productData = useMemo(() => data?.pages.flatMap((page) => page.offers) ?? [], [data])

  const loadMore = () => {
    if (!isLoading && !productIsFetching && hasNextPage) {
      fetchNextPage()
    }
  }

  useFocusEffect(
    useCallback(() => {
      productRefetch()
    }, [])
  )

  return {
    productData,
    productIsLoading: isLoading && !data,
    productIsFetching,
    productRefetch,
    productLoadMore: loadMore,
    loggedin: authState.loggedin,
    guestSheetRef,
    snapPoints,
  }
}
