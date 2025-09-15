import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetTopStoresQuery } from '@services/redux/features/user/userApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import BottomSheet from '@gorhom/bottom-sheet'

interface Props {
  navigation: NavigationProp<ParamListBase>
  category?: string
}

export const useTopAutoEntScreenpresenter = ({ navigation, category }: Props) => {
  const authState = useSelector((state: RootState) => state.auth)
  const { data, isLoading, isFetching, refetch } = useGetTopStoresQuery({
    limit: 100,
    category: category || '',
    type: 'auto-entrepreneur',
  })
  const [autoEntData, setAutoEntData] = useState<any[]>([])
  const [page, setPage] = useState<number>(1)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  useEffect(() => {
    if (data && !isLoading && !isFetching) {
      setAutoEntData((prev) => (page === 1 ? data : [...prev, ...data]))
    }
  }, [data, page])
  const autoEntRefetch = () => {
    setPage(1)
    refetch()
  }

  const loadMore = () => {
    if (!isLoading && !isFetching && page < autoEntData?.totalPages) {
      setPage((prev) => prev + 1)
    }
  }

  useFocusEffect(
    useCallback(() => {
      autoEntRefetch()
    }, [])
  )

  return {
    autoEntData,
    isLoading,
    isFetching,
    autoEntRefetch,
    loadMore,
    loggedin: authState.loggedin,
    guestSheetRef,
    snapPoints,
  }
}
