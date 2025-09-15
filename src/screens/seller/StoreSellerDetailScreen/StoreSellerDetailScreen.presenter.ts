/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppSelector } from '@services/redux/hooks'
import userProfile from '@assets/png/user.png'
import Config from 'react-native-config'
import { useGetStoreReviewsQuery } from '@services/redux/features/enterprise/enterpriseApi'
import { useEffect, useRef, useState } from 'react'
import useReviews from '../../../hooks/useReviews'
import coverEmpty from '@assets/png/blankCover.png'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
export default function useStoreSellerDetailPresenter({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) {
  const disabled = false
  const userState = useAppSelector((state) => state.user)
  const seller = userState.data?.seller
  const storeId = seller?.stores[0].id
  const store = userState.data?.seller?.stores[0]
  const title = store.name
  const pictureId = seller?.profilePath
  const picture = pictureId ? { uri: `${Config.BASE_URL}/${pictureId}` } : userProfile

  const coverId = seller?.coverPath
  const cover = coverId ? { uri: `${Config.BASE_URL}/${coverId}` } : coverEmpty
  const [page, setPage] = useState<number>(1)
  const scrollViewRef = useRef(null)
  const {
    data: sellerReviews,
    isFetching,
    error: sellerReviewsError,
    refetch,
  } = useGetStoreReviewsQuery({ id: storeId, page }, { refetchOnMountOrArgChange: true })
  useEffect(() => {
    refetch()
  }, [])
  const {
    deleteLoading,
    deleteCommentSeller,
    CommentbottomSheetRef,
    snapPointsComment,
    labelComments,
    reviews,
    handleFlagComment,
    checked,
    setChecked,
    FlagbottomSheetRef,
    flagsnapPoints,
    handleAuthorComment,
    alertVisible,
    hideAlert,
    showAlert,
    setActionComment,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
  } = useReviews({
    data: sellerReviews,
    isFetching,
    page,
    refetch,
    setPage,
    checkGuest: true,
    scrollViewRef,
  })
  const handleEditStore = () => {
    seller?.type === 'particular'
      ? navigation.navigate('editParticular')
      : navigation.navigate('SellerRegistration', {
          editInfo: true,
          fromWithinProfile: true,
        })
  }
  return {
    disabled,
    title,
    store,
    picture,
    seller,
    storeId,
    sellerReviewsError,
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
    snapPointsComment,
    CommentbottomSheetRef,
    deleteLoading,
    deleteCommentSeller,
    alertVisible,
    hideAlert,
    showAlert,
    setActionComment,
    replyEdit,
    setReplyEdit,
    actionComment,
    refetchEdit,
    scrollViewRef,
    actionMenu,
    cover,
    isStoreVerified: seller?.type !== 'particular' && seller?.status === 'validated',
    handleEditStore,
  }
}
