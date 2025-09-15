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

export const useTopArtisanScreenpresenter = ({ navigation, category }: Props) => {
  const authState = useSelector((state: RootState) => state.auth)
  const { data, isLoading, isFetching, refetch } = useGetTopStoresQuery({
    limit: 100,
    category: category || '',
    type: 'artisan',
  })
  const [artisanData, setArtisanData] = useState<any[]>([])
  const [page, setPage] = useState<number>(1)
  const guestSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  useEffect(() => {
    if (data && !isLoading && !isFetching) {
      setArtisanData((prev) => (page === 1 ? data : [...prev, ...data]))
    }
  }, [data, page])
  const artisanRefetch = () => {
    setPage(1)
    refetch()
  }

  const loadMore = () => {
    if (!isLoading && !isFetching && page < artisanData?.totalPages) {
      setPage((prev) => prev + 1)
    }
  }

  useFocusEffect(
    useCallback(() => {
      artisanRefetch()
    }, [])
  )

  return {
    artisanData,
    isLoading,
    isFetching,
    artisanRefetch,
    loadMore,
    loggedin: authState.loggedin,
    guestSheetRef,
    snapPoints,
  }
}
