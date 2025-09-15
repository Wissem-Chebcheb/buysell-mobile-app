import BottomSheet from '@gorhom/bottom-sheet'
import { useFocusEffect } from '@react-navigation/native'
import {
  useGetReelCommentsQuery,
  useGetReelsVideoQuery,
} from '@services/redux/features/stream/streamApi'
import { useAppSelector } from '@services/redux/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CommentItem } from './components/ReelComment/ReelComment'
import { checkAuthAndRedirect, getRandomValue } from '@utils/general'
import { FlagValues, ReelProps } from '@Types/global.types'
import { FlagProps } from '@screens/seller/ViewOffreScreen/ViewOffreScreen.presenter'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { streamingOrderByKeys } from '@utils/constants'
import { streamScreenRouteProp } from './StreamScreen'

export const useStreamScreenPresenter = ({
  route,
  navigation,
}: {
  route: streamScreenRouteProp
  navigation: any
}) => {
  const orderParams = route.params?.orderBy
  const offerId = route.params?.offerId
  const { data: userData } = useAppSelector((state) => state.user)
  const [orderBy, setOrderBy] = useState()
  const [page, setPage] = useState(1)
  const [isBlur, setBlur] = useState(true)
  const {
    data: allResults,
    isLoading,
    isFetching,
    refetch,
  } = useGetReelsVideoQuery(
    {
      offerId,
      categoryCode: route.params?.categoryCode,
      subCategoryCode: route.params?.subCategoryCode,
      activityCode: route.params?.activityCode,
      limit: 10,
      orderBy,
      page,
    },
    { refetchOnMountOrArgChange: true, skip: !isBlur }
  )
  useFocusEffect(
    useCallback(() => {
      setBlur(true)
      setOrderBy(
        orderParams && orderParams !== 'random'
          ? orderParams
          : getRandomValue(streamingOrderByKeys || [])
      )
    }, [orderParams])
  )
  const [currentIndex, setCurrentIndex] = useState(0)
  const [videoId, setVideoId] = useState<string | null>(null)
  const [pageComments, setpageComments] = useState(1)
  const [comments, setComments] = useState<CommentItem[]>([])
  const bottomSheetGuest = useRef<BottomSheet>(null)

  const [data, setData] = useState<ReelProps[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)

  useEffect(() => {
    if (allResults?.videos && allResults?.videos.length > 0 && !isLoading && !isFetching) {
      setData(page === 1 ? allResults.videos : [...data, ...allResults.videos])
    }
  }, [allResults, isLoading, isFetching])
  useEffect(() => {
    if (data.length > 0) {
      setLoadingData(false)
      setLoadingMore(false)
    }
  }, [data])
  const refreshScreen = () => {
    // setCurrentIndex(0)
    setPage(1)
    refetch()
  }
  const handleChangeIndexValue = ({ index }: { index: number }) => {
    // setCurrentIndex(index)
    // setVideoId(reels?.[index]?.videoId)
  }
  const loadMore = () => {
    if (allResults?.metadata.hasNextPage && !isLoading && !isFetching && !loadingData) {
      setPage((prevPage) => prevPage + 1)
    }
  }
  const [checked, setChecked] = useState<FlagProps>({
    commentId: '',
    flag: FlagValues.FLAG1,
  })
  const flagsnapPoints = useMemo(() => {
    if (checked.flag === FlagValues.FLAG6) {
      return ['100%']
    }
    return ['70%']
  }, [checked])
  const { loggedin } = useAppSelector((state) => state.auth)
  const bottomSheetRefComments = useRef<BottomSheet>(null)
  const openModalComment = () => {
    bottomSheetRefComments.current?.snapToIndex(0)
  }
  const closeModalComment = () => {
    bottomSheetRefComments.current?.close()
  }
  const videoRef = useMemo(() => videoId || data?.[0]?.videoId, [data, videoId])

  const {
    data: dataComments,
    refetch: refetchComment,
    isLoading: isLoadingComments,
    isFetching: isFetchingComments,
  } = useGetReelCommentsQuery(
    {
      limit: 10,
      page: pageComments,
      videoId: videoRef,
    },
    { skip: !videoRef, refetchOnMountOrArgChange: true }
  )
  const refreshComments = () => {
    setComments([])
    setpageComments(1)
    refetchComment()
  }
  useEffect(() => {
    if (dataComments?.data && !isLoadingComments && !isFetchingComments) {
      setComments((prevComments) =>
        pageComments === 1 ? dataComments.data : [...prevComments, ...dataComments.data]
      )
    }
  }, [dataComments, pageComments])
  const loadMoreComment = () => {
    if (
      !isFetchingComments &&
      !isLoadingComments &&
      dataComments?.meta?.pageCount &&
      pageComments < dataComments?.meta?.pageCount
    ) {
      setpageComments((prevPage) => prevPage + 1)
    }
  }
  const FlagbottomSheetRef = useRef<BottomSheet>(null)
  const openModalFlag = (commentId: string) => {
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return
    FlagbottomSheetRef.current?.snapToIndex(0)
  }
  const viewHeight = useRef(0)
  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = e.nativeEvent.contentOffset.y
    const visibleHeight = e.nativeEvent.layoutMeasurement.height
    const bottomNavHeight = -200
    const adjustedOffsetY = offsetY - bottomNavHeight
    const index = Math.floor(adjustedOffsetY / visibleHeight)
    setCurrentIndex(index)
    setVideoId(data?.[index]?.videoId)
    if (index >= data.length - 2 && allResults?.metadata.hasNextPage) {
      setLoadingMore(true)
      loadMore()
    }
  }
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', (e) => {
      setData([])
      setCurrentIndex(0)
      setBlur(false)
      setLoadingData(true)
      setPage(1)
      bottomSheetRefComments.current?.close()
      navigation.setParams({
        offerId: null,
        activityCode: null,
        categoryCode: null,
        subCategoryCode: null,
        orderBy: null,
      })
    })

    return unsubscribe
  }, [navigation])

  return {
    reels: data,
    currentIndex,
    isLoading: loadingData,
    handleChangeIndexValue,
    refreshScreen,
    isFetching,
    loggedin,
    userData,
    bottomSheetRefComments,
    closeModalComment,
    openModalComment,
    videoId,
    refreshComments,
    comments,
    loadMoreComment,
    setComments,
    bottomSheetGuest,
    openModalFlag,
    flagsnapPoints,
    FlagbottomSheetRef,
    checked,
    setChecked,
    countComments: dataComments?.meta?.itemCount,
    loadMore,
    handleScroll,
    viewHeight,
    videoRef,
    loadingMore,
    setData,
  }
}
