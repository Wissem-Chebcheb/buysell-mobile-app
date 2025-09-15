/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useGetProductByIdQuery,
  useGetProductReviewsQuery,
} from '@services/redux/features/product/productApi'
import { useAppSelector } from '@services/redux/hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import Config from 'react-native-config'
import BottomSheet from '@gorhom/bottom-sheet'
import useReviews from '../../../hooks/useReviews'

const heightSnapPoint = '85%'

export type FlagProps = {
  commentId: string
  flag: string
}
const useViewOffreScreenPresenter = ({ route }: { navigation: any; route: any }) => {
  const { productId } = route.params as {
    productId: string
  }
  const scrollViewRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [product, setProduct] = useState<any>(null)
  const { data } = useGetProductByIdQuery(
    { id: productId },
    { refetchOnMountOrArgChange: true }
  )
  const [page, setPage] = useState<number>(1)
  const {
    data: productReviews,
    isFetching,
    refetch,
  } = useGetProductReviewsQuery({ id: productId, page })
  const sharedBottomRef = useRef<BottomSheet>(null)
  const handleShared = () => {
    sharedBottomRef.current?.snapToIndex(0)
  }
  const {
    deleteLoading,
    deleteCommentSeller,
    CommentbottomSheetRef,
    snapPointsComment,
    alertVisible,
    hideAlert,
    showAlert,
    setActionComment,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    labelComments,
    reviews,
    handleFlagComment,
    checked,
    setChecked,
    FlagbottomSheetRef,
    flagsnapPoints,
    handleAuthorComment,
    actionMenu,
  } = useReviews({
    data: productReviews,
    isFetching,
    page,
    refetch,
    setPage,
    checkGuest: true,
    scrollViewRef,
  })
  const userState = useAppSelector((state) => state.user)
  const isEnterprise = userState.data?.ownEnterprise
  const isArtisan = userState.data?.artisan
  const sellerId = product?.artisan ? product.artisan.id : product?.store?.id
  const supplierId = isEnterprise ? isEnterprise?.stores[0].id : isArtisan?.id

  const picture = product?.store ? product?.store?.profilePath : product?.artisan?.profilePath

  useEffect(() => {
    refetch()
    if (data) {
      setProduct(data.offer)
    }
  }, [data, productId])

  const images = (product?.pictures || []).map((picture: any) => ({
    uri: `${Config.BASE_URL}/${picture.path}`,
  }))

  const disabled = false

  const bottomSheetRef = useRef<BottomSheet>(null)
  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])

  return {
    handleAuthorComment,
    product,
    data,
    disabled,
    reviews,
    supplierId,
    sellerId,
    picture,
    images,
    isVisible,
    setIsVisible,
    bottomSheetRef,
    filterSnapPoints,
    FlagbottomSheetRef,
    checked,
    setChecked,
    handleFlagComment,
    flagsnapPoints,
    labelComments,
    productReviewsLoading: isFetching,
    setPage,
    refetch,
    actionMenu,
    deleteLoading,
    deleteCommentSeller,
    CommentbottomSheetRef,
    snapPointsComment,
    alertVisible,
    hideAlert,
    showAlert,
    setActionComment,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    scrollViewRef,
    handleShared,
    sharedBottomRef,
  }
}

export default useViewOffreScreenPresenter
