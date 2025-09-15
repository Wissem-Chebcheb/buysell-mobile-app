/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useFavoriteProductMutation,
  useGetProductByIdQuery,
  useGetProductReviewsQuery,
  useGetOfferDeliveryPriceQuery,
  useSearchAllProductsQuery,
} from '@services/redux/features/product/productApi'
import {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
} from '@services/redux/features/cities/citiesApi'
import { useAddOfferToCartMutation } from '@services/redux/features/shoppingCart/shoppingCartApi'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import Config from 'react-native-config'
import { Socket, io } from 'socket.io-client'
import EmptyImg from '@assets/png/empty.png'
import BottomSheet from '@gorhom/bottom-sheet'
import { checkAuthAndRedirect, exit } from '@utils/general'
import useReviews from '../../hooks/useReviews'
import { Alert, Animated, BackHandler, TextInput } from 'react-native'
import { SocketRoom } from '@Types/chat.types'
import SelectDropdown from 'react-native-select-dropdown'
import { DeliveryPrice } from '@Types/cart.types'
import { logError } from '@utils/firebase'
import { MediaType } from '@Types/global.types'

const heightSnapPoint = '85%'

const useProductDetailPresenter = ({ navigation, route }: { navigation: any; route: any }) => {
  const { productId, from } = route.params as {
    productId: string
    from?: string
  }
  const [addOfferToCartMutation, { isLoading: addOfferToCartIsLoading }] =
    useAddOfferToCartMutation()
  const [isVisible, setIsVisible] = useState<'image' | 'video' | null>(null)
  const [product, setProduct] = useState<any>(null)
  const [pictures, setPictures] = useState<MediaType[]>([])
  const [mediaSelected, setMediaSelected] = useState<MediaType | null>(null)
  const dispatch = useAppDispatch()
  const [amount, setAmount] = useState<number>(1)
  const [imageIndex, setImageIndex] = useState<number>(0)
  const { data, isLoading, error } = useGetProductByIdQuery(
    { id: productId },
    { refetchOnMountOrArgChange: true }
  )

  const [page, setPage] = useState<number>(1)
  const scrollViewRef = useRef(null)

  const logoutBottomSheetRef = useRef<BottomSheet>(null)
  const {
    data: productReviews,
    isFetching,
    refetch,
  } = useGetProductReviewsQuery({ id: productId, page })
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
    deleteLoading,
    hideAlert,
    showAlert,
    setActionComment,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
    deleteReview,
    deleteReviewLoading,
    handleEdit,
    loadingUpdateReview,
    commentEdit,
    handleCommentEdit,
  } = useReviews({
    data: productReviews,
    isFetching,
    page,
    refetch,
    setPage,
    checkGuest: true,
    logoutBottomSheetRef,
    scrollViewRef,
  })

  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const communeDropdownRef = useRef<SelectDropdown>(null)
  const [selectedWilaya, setSelectedWilaya] = useState<string | undefined>(undefined)
  const [selectedCommune, setSelectedCommune] = useState<string | undefined>(undefined)

  const { data: wilayasData } = useGetAllWilayasQuery({})
  const { data: communesData } = useGetCommunesByWilayaQuery(
    {
      id: selectedWilaya,
    },
    { skip: !selectedWilaya }
  )
  const { data: deliveryPriceData, isLoading: deliveryPriceLoading } =
    useGetOfferDeliveryPriceQuery<{ data: DeliveryPrice; isLoading: boolean }>(
      {
        offerId: productId,
        wilayaId: selectedWilaya,
        communeId: selectedCommune,
      },
      {
        skip: !productId || !selectedWilaya || !selectedCommune,
      }
    )

  const [favoriteProductMutation, { isLoading: loadingFavoriteProduct }] =
    useFavoriteProductMutation()
  const [star, setStar] = useState<boolean>(false)
  // const [categoryCode, setCategoryCode] = useState<string>('')
  const {
    data: productData,
    isLoading: productLoading,
    error: productError,
    refetch: productRefetch,
  } = useSearchAllProductsQuery({})
  const userState = useAppSelector((state) => state.user)
  const { loggedin } = useAppSelector((state) => state.auth)

  const seller = userState.data?.seller
  const storeId = product?.store?.id
  const isOwner = seller?.stores[0].id === storeId

  const picture = product?.store?.profilePath

  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)
  const socketRef = useRef<Socket | null>(null)
  const sharedBottomSheetRef = useRef<BottomSheet>(null)
  useEffect(() => {
    refetch()
    if (data) {
      setProduct(data.offer)
      const pictures: { path: string; type: string }[] = [
        ...(data.offer?.videos?.length
          ? [
              {
                uri: `${Config.STREAMING_URL}/api/v1/video-stream/thumbnail/${data.offer.id}`,
                type: 'video',
              },
            ]
          : []),
        ...(data.offer?.pictures?.map((p: any) => ({
          uri: `${Config.BASE_URL}/${p.path}`,
          type: 'image',
        })) ?? []),
      ]
      setPictures(pictures)
      // setCategoryCode(data.offer?.categoryCode)
      setStar(data.favoritedByUser)
    }
  }, [data, productId])

  // useEffect(() => {
  //   productRefetch()
  // }, [categoryCode])

  useEffect(() => {
    const socket = io(Config.BASE_URL + '/chat', {
      extraHeaders: {
        Authorization: token ?? '',
      },
    })
    socketRef.current = socket
    return () => {
      socket.disconnect()
    }
  }, [token])

  const handleNewRoom = (room: SocketRoom) => {
    const getLogoUri = () => {
      if (room?.store?.profilePath) {
        return { uri: `${Config.BASE_URL}/${room.store.profilePath}` }
      } else return EmptyImg
    }

    navigation?.navigate('Discussion', {
      title: room?.store?.name,
      logo: getLogoUri(),
      room: room,
      seller: false,
    })
  }

  const contactSeller = async () => {
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return
    if (!storeId) return
    try {
      // Emit createRoom event
      await socketRef?.current?.emit('createRoom', { sellerId: storeId })
      // Define the event handler

      // Register the event handler once
      socketRef?.current?.off('newRoom', handleNewRoom) // Remove any previous handlers
      socketRef?.current?.on('newRoom', handleNewRoom)
    } catch (error) {
      logError(error)
    }
  }
  const bottomSheetGuest = useRef<BottomSheet>(null)

  const handlePress = async () => {
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return
    try {
      setStar((prev) => !prev)
      await favoriteProductMutation({ id: productId }).unwrap()
    } catch (error) {
      setStar((prev) => !prev)
      logError(error)
    }
  }

  const images = (product?.pictures || []).map((picture: any) => ({
    uri: `${Config.BASE_URL}/${picture.path}`,
  }))

  const disabled = false

  const bottomSheetRef = useRef<BottomSheet>(null)
  const filterSnapPoints = useMemo(() => [heightSnapPoint], [])
  const snapPoints = useMemo(() => ['35%'], [])
  const inputCommentEditRef = useRef<TextInput>(null)

  const handleOpenSharedModal = () => {
    sharedBottomSheetRef.current?.snapToIndex(0)
  }

  const handleMediaPress = (item: MediaType) => {
    setMediaSelected(item)
  }
  const scaleAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start()
  }, [scaleAnim])
  const imageList = pictures?.filter((item) => item.type === 'image') || []

  const onNavigation = () => {
    if (from === 'video') {
      navigation.navigate('Stream', {
        offerId: productId,
        from: 'video',
      })
    } else {
      exit(navigation)
    }
  }
  const backAction = () => {
    if (from === 'video') {
      navigation.navigate('Stream', {
        offerId: productId,
        from: 'video',
      })
    } else {
      exit(navigation)
    }
    return true
  }
  useEffect(() => {
    const unsusbscrip = BackHandler.addEventListener('hardwareBackPress', backAction)
    return () => unsusbscrip
  }, [])
  const [visibleModalBasket, setVisibleModalBasket] = useState(false)
  const openModaBasket = () => setVisibleModalBasket(true)
  const closeModaBasket = () => setVisibleModalBasket(false)
  return {
    handleAuthorComment,
    snapPoints,
    filterSnapPoints,
    bottomSheetRef,
    productId,
    addOfferToCartMutation,
    addOfferToCartIsLoading,
    product,
    setProduct,
    amount,
    setAmount,
    star,
    isLoading,
    handlePress,
    disabled,
    error,
    data,
    productReviewsLoading: isFetching,
    isOwner,
    picture,
    images,
    isVisible,
    setIsVisible,
    imageIndex,
    setImageIndex,
    reviews,
    contactSeller,
    productData,
    productLoading,
    productError,
    productRefetch,
    loggedin,
    loadingFavoriteProduct,
    bottomSheetGuest,
    labelComments,
    FlagbottomSheetRef,
    flagsnapPoints,
    checked,
    setChecked,
    handleFlagComment,
    logoutBottomSheetRef,
    userId: userState.data?.id,
    alertVisible,
    CommentbottomSheetRef,
    snapPointsComment,
    deleteLoading,
    hideAlert,
    showAlert,
    setActionComment,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
    refetchPage: refetch,
    setPage,
    scrollViewRef,
    deleteReview,
    deleteReviewLoading,
    handleCommentEdit,
    commentEdit,
    inputCommentEditRef,
    handleEdit,
    loadingUpdateReview,
    sharedBottomSheetRef,
    handleOpenSharedModal,
    wilayaDropdownRef,
    communeDropdownRef,
    wilayasData: data?.offer?.deliveryPersonnalWilayas ?? wilayasData,
    communesData,
    selectedWilaya,
    selectedCommune,
    setSelectedWilaya,
    setSelectedCommune,
    homePrice: deliveryPriceData?.home,
    stopdeskPrice: deliveryPriceData?.stopdesk,
    deliveryPriceLoading,
    pictures,
    handleMediaPress,
    mediaSelected,
    scaleAnim,
    imageList,
    onNavigation,
    dispatch,
    closeModaBasket,
    openModaBasket,
    visibleModalBasket,
  }
}

export default useProductDetailPresenter
