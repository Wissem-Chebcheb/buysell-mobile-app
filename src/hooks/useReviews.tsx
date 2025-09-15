import BottomSheet from '@gorhom/bottom-sheet'
import { FlagProps } from '@screens/seller/ViewOffreScreen/ViewOffreScreen.presenter'
import {
  useDeleteReviewMutation,
  useReplyReviewMutation,
  useUpdateReviewMutation,
} from '@services/redux/features/review/reviewApi'
import { useAppSelector } from '@services/redux/hooks'
import { CommentItemProps, FlagValues } from '@Types/global.types'
import { logError } from '@utils/firebase'
import { checkAuthAndRedirect, getLabelComments } from '@utils/general'
import { t } from 'i18next'
import { RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import Toast from 'react-native-toast-message'

export default function useReviews({
  data,
  isFetching,
  refetch,
  page,
  setPage,
  checkGuest,
  logoutBottomSheetRef,
  scrollViewRef,
}: {
  data: any
  isFetching: any
  refetch: any
  page: number
  setPage: any
  checkGuest?: boolean
  logoutBottomSheetRef?: RefObject<BottomSheet>
  scrollViewRef?: RefObject<ScrollView>
}) {
  const [checked, setChecked] = useState<FlagProps>({
    commentId: '',
    flag: FlagValues.FLAG1,
  })

  const [replyEdit, setReplyEdit] = useState<boolean>(false)
  const { loggedin } = useAppSelector((state) => state.auth)
  const FlagbottomSheetRef = useRef<BottomSheet>(null)
  const [reviews, setReviews] = useState<any>(null)
  const [labelComments, setLabelComments] = useState<string | null>()
  const [actionComment, setActionComment] = useState<CommentItemProps | undefined>()

  useEffect(() => {
    if (data && !isFetching && data.reviews?.length > 0) {
      if (page === 1) {
        setReviews(data)
        setLabelComments(getLabelComments(data?.reviews?.length ?? 0, page, data?.totalPages))
      } else if (page > 1) {
        const countReviews = reviews?.reviews?.length + data?.reviews?.length
        setLabelComments(getLabelComments(countReviews, page, data?.totalPages))
        setReviews((prev: any) => ({
          ...prev,
          reviews: [...(reviews?.reviews ?? []), ...(data?.reviews ?? [])],
        }))
      }
    } else {
      setLabelComments(getLabelComments(0, page, data?.totalPages ?? 0))
    }
  }, [page, isFetching])
  const handleFlagComment = () => {
    let isAuth = true
    if (checkGuest && logoutBottomSheetRef) {
      isAuth = checkAuthAndRedirect(logoutBottomSheetRef, loggedin)
    }

    if (isAuth) {
      setChecked((prev) => ({ ...prev, actionComment }))
      CommentbottomSheetRef.current?.close()
      FlagbottomSheetRef.current?.snapToIndex(0)
    }
  }
  const flagsnapPoints = useMemo(() => {
    if (checked.flag === FlagValues.FLAG6) {
      return ['100%']
    }
    return ['65%']
  }, [checked])
  const handleAuthorComment = () => {
    const totalPages = data?.totalPages
    if (page < totalPages) {
      setPage((prev: number) => prev + 1)
    } else {
      setPage(1)
    }
  }
  const [alertVisible, setAlertVisible] = useState(false)
  const showAlert = () => setAlertVisible(true)
  const hideAlert = () => setAlertVisible(false)
  const CommentbottomSheetRef = useRef<BottomSheet>(null)
  const snapPointsComment = useMemo(() => ['30%'], [])
  const [replyReviewMutation, { isLoading: deleteLoading }] = useReplyReviewMutation()
  const [deleteReviewMutation, { isLoading: deleteReviewLoading }] = useDeleteReviewMutation()

  const deleteCommentSeller = async () => {
    if (!actionComment?.id) return
    await replyReviewMutation({ id: actionComment.id, reply: null })
      .unwrap()
      .then((resp) => {
        Toast.show({
          type: 'success',
          text1: t('alerts.comment_delete'),
          visibilityTime: 4000,
        })
        setActionComment(undefined)
        setReplyEdit(false)
        refetch()
        CommentbottomSheetRef.current?.close()
        setAlertVisible(false)
      })
      .catch((err) => {
        logError(err)
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          visibilityTime: 4000,
        })
      })
  }
  const [commentEdit, setCommentEdit] = useState<string>('')
  const handleCommentEdit = (text: string) => {
    setCommentEdit(text)
  }
  const [updateReview, { isLoading: loadingUpdateReview }] = useUpdateReviewMutation()
  const handleEdit = async () => {
    if (!actionComment?.id) return
    if (actionComment?.reply) {
      Toast.show({
        type: 'error',
        text1: t('client.error_response'),
        visibilityTime: 4000,
      })
      setActionComment(undefined)
      setReplyEdit(false)
    } else {
      await updateReview({ id: actionComment.id, description: commentEdit })
        .unwrap()
        .then((resp) => {
          Toast.show({
            type: 'success',
            text1: t('alerts.comment_update'),
            visibilityTime: 4000,
          })
          refetch()
          setReplyEdit(false)
          setActionComment(undefined)
          setPage(1)
          setTimeout(() => {
            scrollViewRef?.current?.scrollTo({ y: 500, animated: true })
          }, 500)
        })
        .catch((e) => {
          logError(e)
          Toast.show({
            type: 'error',
            text1: t('common.error'),
            visibilityTime: 4000,
          })
        })
    }
  }

  const deleteReview = async () => {
    if (!actionComment?.id) return
    if (actionComment?.reply) {
      Toast.show({
        type: 'error',
        text1: t('client.error_response'),
        visibilityTime: 4000,
      })
      setActionComment(undefined)
      setReplyEdit(false)
      return
    }
    await deleteReviewMutation({ id: actionComment.id })
      .unwrap()
      .then((resp) => {
        Toast.show({
          type: 'success',
          text1: t('alerts.comment_delete'),
          visibilityTime: 4000,
        })
        setActionComment(undefined)
        setReplyEdit(false)
        refetch()
        CommentbottomSheetRef.current?.close()
        setAlertVisible(false)
      })
      .catch((e) => {
        logError(e)
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          visibilityTime: 4000,
        })
      })
  }
  const actionMenu = (comment: CommentItemProps) => {
    setActionComment(comment)
    CommentbottomSheetRef.current?.snapToIndex(0)
  }
  const refetchEdit = () => {
    setActionComment(undefined)
    setReplyEdit(false)
  }
  return {
    labelComments,
    isFetching,
    data,
    reviews,
    handleFlagComment,
    checked,
    setChecked,
    FlagbottomSheetRef,
    flagsnapPoints,
    handleAuthorComment,
    setPage,
    refetch,
    CommentbottomSheetRef,
    snapPointsComment,
    deleteLoading,
    deleteCommentSeller,
    alertVisible,
    showAlert,
    hideAlert,
    setActionComment,
    replyEdit,
    setReplyEdit,
    actionComment,
    refetchEdit,
    actionMenu,
    deleteReview,
    deleteReviewLoading,
    handleEdit,
    loadingUpdateReview,
    commentEdit,
    handleCommentEdit,
  }
}
