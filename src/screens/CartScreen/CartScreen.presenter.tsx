/* eslint-disable @typescript-eslint/no-explicit-any */
import BottomSheet from '@gorhom/bottom-sheet'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useCreateCommandMutation } from '@services/redux/features/order/orderApi'
import {
  useGetShoppingCartQuery,
  useUpdateAmountToOfferMutation,
} from '@services/redux/features/shoppingCart/shoppingCartApi'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Cart } from '@Types/cart.types'
import cartStyles from './style'
import i18next from 'i18next'
import {
  useDeleteAddressMutation,
  useGetAllAddressesQuery,
  useUpdateDefaultAddressMutation,
} from '@services/redux/features/address/addressApi'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import { Animated, BackHandler } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import { DeliveryAddress } from '@Types/wilaya.types'

export const useCartScreenPresenter = ({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) => {
  const { data, refetch, isLoading, isFetching } = useGetShoppingCartQuery<{
    data: Cart[]
    isLoading: boolean
    isFetching: boolean
  }>({})
  const [loadingData, setLoadingData] = useState(true)
  const {
    data: addressData,
    isLoading: addressIsLoading,
    refetch: addressRefetch,
  } = useGetAllAddressesQuery<{ data: DeliveryAddress[]; isLoading: boolean }>({})
  const [updateDefaultAddress] = useUpdateDefaultAddressMutation()

  const [deleteAddressId, setDeleteAddressId] = useState<string>('')
  const [deleteAddressMutation, { isLoading: deleteAddressIsLoading }] =
    useDeleteAddressMutation()
  const [updateAmountToOfferMutation, { isLoading: updateAmountToOfferIsLoading }] =
    useUpdateAmountToOfferMutation()
  const [cartGroupedProducts, setCartGroupedProducts] = useState<Cart[]>([])
  const [createOrderMutation, { isLoading: createOrderIsLoading }] = useCreateCommandMutation()
  const [selectedOffers, setSelectedOffers] = useState<
    {
      offerId: string
      price: string
      amount: number
      deliveryCompanyId: string | null
      deliveryType: number | null
      deliveryPrice?: number
      deliveryMode: null
    }[]
  >([])
  const [offerIdsDelivrey, setOfferIdsDelivrey] = useState<any[]>([])
  const [delivery, setDelivery] = useState<
    {
      offerId: string
      deliveryType: number | null
      deliveryCompanyId: string | null
      home: string | null
      stopdesk: string | null
    }[]
  >([])
  const deliveryDropdownRef = useRef<SelectDropdown>(null)
  const cartBottomSheetRef = useRef<BottomSheet>(null)
  const confirmBottomSheetRef = useRef<BottomSheet>(null)
  const removeBottomSheetRef = useRef<BottomSheet>(null)
  const deleteAddressBottomRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['70%'], [])
  const removeSnapPoints = useMemo(() => ['40%'], [])
  const deleteAddressSnapPoints = useMemo(() => ['45%'], [])
  const { loggedin } = useSelector((state: RootState) => state.auth)
  const [productData, setProductData] = useState<{
    id: string
    title: string
    checked: boolean
  } | null>(null)
  useEffect(() => {
    if (data) {
      setCartGroupedProducts(data)
      const allOffers = data
        .flatMap((cart) => cart.cartLines)
        .filter((cartLine) => cartLine.offer?.deliveryPrice)
        .map((cartLine) => {
          let deliveryType = 2
          if (
            !cartLine.offer.deliveryPrice.deliveryCompanyId &&
            !cartLine.offer.deliveryPrice.deliveryPersonalId
          ) {
            deliveryType = 0
          }
          return {
            offerId: cartLine.offer.id,
            deliveryType: deliveryType,
            deliveryCompanyId: cartLine.offer.deliveryPrice.deliveryCompanyId,
            home: cartLine.offer.deliveryPrice.home,
            stopdesk: cartLine.offer.deliveryPrice.stopdesk,
          }
        })
      setDelivery(allOffers)
      setTimeout(() => setLoadingData(false), 1500)
    }
  }, [data, isLoading, isFetching])
  const total = useMemo(
    () =>
      cartGroupedProducts.length && selectedOffers.length === 0
        ? 0
        : selectedOffers.reduce((sum, offer) => sum + offer?.price * offer.amount, 0),
    [selectedOffers]
  )
  const totalDelivery = useMemo(
    () =>
      cartGroupedProducts.length && selectedOffers.length === 0
        ? 0
        : selectedOffers.reduce((sum, offer) => sum + Number(offer?.deliveryPrice ?? 0), 0),
    [selectedOffers]
  )
  useFocusEffect(
    useCallback(() => {
      refetch()
      addressRefetch()
    }, [])
  )

  const styles = cartStyles(i18next.language)

  const drawerAnimation = useRef(new Animated.Value(0)).current

  const containerTranslateY = drawerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [300, -155],
  })
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const toggleDrawer = (close?: boolean) => {
    let toValue = 0
    if (typeof close !== 'boolean') {
      toValue = isDrawerOpen ? 0 : 1
    }
    Animated.spring(drawerAnimation, {
      toValue,
      useNativeDriver: true,
    }).start()
    setIsDrawerOpen(!isDrawerOpen)
  }

  const handleBackPress = () => {
    toggleDrawer(true)
    return false
  }
  const [checkedSellers, setCheckedSellers] = useState<any>({})
  useEffect(() => {
    const unsusbscrip = BackHandler.addEventListener('hardwareBackPress', handleBackPress)
    return () => unsusbscrip
  }, [])
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      handleBackPress()
      setCartGroupedProducts([])
      setSelectedOffers([])
      setLoadingData(true)
    })
    return unsubscribe
  }, [navigation])
  const hasValidDeliveryMode = useMemo(
    () =>
      selectedOffers.some(
        (line) => line?.deliveryMode === 'personal' || line?.deliveryMode === 'company'
      ),
    [[selectedOffers]]
  )
  const selectedAddressId = useMemo(() => {
    return addressData?.find((address) => address.isDefault)?.id
  }, [addressData, addressIsLoading])
  return {
    data,
    isLoading: loadingData,
    isFetching,
    updateAmountToOfferMutation,
    updateAmountToOfferIsLoading,
    createOrderMutation,
    createOrderIsLoading,
    cartGroupedProducts,
    total,
    totalDelivery,
    selectedOffers,
    setSelectedOffers,
    cartBottomSheetRef,
    snapPoints,
    refetch,
    styles,
    deliveryDropdownRef,
    confirmBottomSheetRef,
    removeBottomSheetRef,
    removeSnapPoints,
    deleteAddressBottomRef,
    productData,
    setProductData,
    addressDataState: addressData,
    addressIsLoading,
    deleteAddressId,
    setDeleteAddressId,
    deleteAddressSnapPoints,
    addressRefetch,
    deleteAddressMutation,
    deleteAddressIsLoading,
    loggedin,
    offerIdsDelivrey,
    setOfferIdsDelivrey,
    updateDefaultAddress,
    containerTranslateY,
    toggleDrawer,
    checkedSellers,
    setCheckedSellers,
    setIsDrawerOpen,
    delivery,
    setDelivery,
    isDrawerOpen,
    hasValidDeliveryMode,
    selectedAddressId,
  }
}
