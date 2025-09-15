import BottomSheet from '@gorhom/bottom-sheet'
import { useGetStoreReviewsQuery } from '@services/redux/features/seller/sellerApi'
import { RootState } from '@services/redux/store'
import useReviews from '../../hooks/useReviews'
import { useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { useAppSelector } from '@services/redux/hooks'
import { TextInput } from 'react-native'
const heightSnapPoint = '85%'
export const useStoreDetailScreenPresenter = ({ storeId }: { storeId: string }) => {
  const bottomSheetRef = useRef<BottomSheet>(null)
  const bottomLogout = useRef<BottomSheet>(null)
  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])
  const snapPoints = useMemo(() => ['40%'], [])
  const userState = useAppSelector((state) => state.user)
  const { loggedin } = useSelector((state: RootState) => state.auth)
  const [page, setPage] = useState<number>(1)
  const {
    data: sellerReviews,
    isFetching,
    refetch,
    isLoading: loadingReviews,
  } = useGetStoreReviewsQuery({ id: storeId, page }, { refetchOnMountOrArgChange: true })

  const inputCommentEditRef = useRef<TextInput>(null)
  const scrollViewRef = useRef(null)
  const ShareBottomSheetRef = useRef<BottomSheet>(null)
  const {
    labelComments,
    reviews,
    handleFlagComment,
    checked,
    setChecked,
    FlagbottomSheetRef,
    flagsnapPoints,
    handleAuthorComment,
    alertVisible,
    CommentbottomSheetRef,
    snapPointsComment,
    hideAlert,
    showAlert,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
    deleteReview,
    handleCommentEdit,
    commentEdit,

    handleEdit,
    loadingUpdateReview,
    deleteReviewLoading,
  } = useReviews({
    data: sellerReviews,
    isFetching,
    page,
    refetch,
    setPage,
    checkGuest: true,
    logoutBottomSheetRef: bottomLogout,
    scrollViewRef,
  })
  const handleOpenShared = () => {
    ShareBottomSheetRef.current?.snapToIndex(0)
  }
  const [reportStore, setReportStore] = useState(false)
  const onReportStore = () => {
    FlagbottomSheetRef.current?.snapToIndex(0)
    setReportStore(true)
  }
  const onCloseReportStore = () => {
    setReportStore(false)
  }
  return {
    bottomLogout,
    bottomSheetRef,
    filterSnapPoints,
    loggedin,
    snapPoints,
    FlagbottomSheetRef,
    setChecked,
    checked,
    handleFlagComment,
    flagsnapPoints,
    labelComments,
    sellerReviewsLoading: isFetching,
    handleAuthorComment,
    reviews,
    refetchPage: refetch,
    setPage,
    userId: userState.data?.id,
    alertVisible,
    CommentbottomSheetRef,
    snapPointsComment,
    hideAlert,
    showAlert,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
    deleteReview,
    deleteReviewLoading,
    scrollViewRef,
    handleCommentEdit,
    commentEdit,
    inputCommentEditRef,
    handleEdit,
    loadingUpdateReview,
    loadingReviews,
    ShareBottomSheetRef,
    handleOpenShared,
    onCloseReportStore,
    reportStore,
    onReportStore,
  }
}
