/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetProductForSellerQuery } from '@services/redux/features/product/productApi'
import { useAppSelector } from '@services/redux/hooks'
import BottomSheet from '@gorhom/bottom-sheet'
import { FilterOffersSeller } from '@Types/global.types'
import { FlatList } from 'react-native'
export const useProductListScreenPresenter = ({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) => {
  const [page, setPage] = useState(1)
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  const storeId: string = isSeller?.stores[0].id
  const [products, setProducts] = useState<any[]>([])
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>()
  const [filterData, setFilterData] = useState<FilterOffersSeller | null>(null)
  const { data, error, isLoading, isFetching, refetch } = useGetProductForSellerQuery({
    id: storeId,
    page: page,
    filterData,
  })
  const bottomSheetRef = useRef<BottomSheet>(null)
  const statusBottomSheetRef = useRef<BottomSheet>(null)
  const filterBottomSheetRef = useRef<BottomSheet>(null)
  const sortBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['45%'], [])
  const sortSnapPoints = useMemo(() => ['50%'], [])
  const filterSnapPoints = useMemo(() => ['75%'], [])
  const [loading, setLoading] = useState(false)

  const handleSheetChanges = useCallback((index: number) => {}, [])
  const loadMore = () => {
    if (
      !isLoading &&
      !isFetching &&
      data?.totalPages &&
      page < data.totalPages &&
      data?.offers?.length > 0
    ) {
      setPage((prevPage) => prevPage + 1)
    }
  }
  const refreshScreen = () => {
    page !== 1 ? setPage(1) : refetch()
  }
  const flatListRef = useRef<FlatList>(null)
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      flatListRef.current?.scrollToOffset({ animated: false, offset: 0 })
      page! == 1 ? setPage(1) : refetch()
    })
    return unsubscribe
  }, [navigation])
  useFocusEffect(
    useCallback(() => {
      if (data?.offers && !isLoading && !isFetching) {
        setProducts((prevProducts) =>
          page === 1 ? data.offers : [...prevProducts, ...data.offers]
        )
      }
    }, [data?.offers, page])
  )

  const handleAddOffre = () => {
    // if (userState.data?.seller?.status === 'pending' && data?.totalCount === 5) {
    //   Toast.show({
    //     type: 'error',
    //     text1: t('seller_offers.denied_transactions'),
    //     visibilityTime: 1000,
    //   })
    // } else {
    navigation.navigate('AddOffer')
    // }
  }

  const [searchText, setSearchText] = useState('')
  const onFilter = (data: FilterOffersSeller) => setFilterData(data)
  const onSort = (data: FilterOffersSeller) => setFilterData(data)
  const onSearch = (text?: string) => setFilterData((prev) => ({ ...prev, searchQuery: text }))

  const handleSearch = (text: string) => {
    setSearchText(text)
    if (text.length > 3) {
      onSearch(text)
    } else if (text.length === 0) {
      onSearch(undefined)
    }
  }
  const [isReadyToShowEmpty, setIsReadyToShowEmpty] = useState(false)

  // useEffect(() => {
  //   let timeout: any
  //   if (!isLoading && !isFetching && products?.length === 0 && !loadingMore) {
  //     timeout = setTimeout(() => {
  //       setIsReadyToShowEmpty(true)
  //     }, 300)
  //   } else {
  //     setIsReadyToShowEmpty(false)
  //   }
  //   return () => clearTimeout(timeout)
  // }, [isLoading, isFetching, products])
  const confirmationEditOffer = useRef<BottomSheet>(null)
  const [productSelected, setProductSelected] = useState<string | null>(null)
  const navigateToEditProduct = (id: string) => {
    confirmationEditOffer.current?.snapToIndex(0)
    setProductSelected(id)
  }

  return {
    bottomSheetRef,
    statusBottomSheetRef,
    filterBottomSheetRef,
    sortBottomSheetRef,
    snapPoints,
    sortSnapPoints,
    filterSnapPoints,
    loading,
    products,
    setProducts,
    isLoading,
    selectedProductId,
    setSelectedProductId,
    loadMore,
    handleSheetChanges,
    data,
    refreshScreen,
    status: isSeller?.status,
    handleAddOffre,
    isFetching,
    mainActivity: isSeller?.mainActivity,
    onFilter,
    onSort,
    onSearch,
    handleSearch,
    searchText,
    isReadyToShowEmpty,
    flatListRef,
    confirmationEditOffer,
    navigateToEditProduct,
    productSelected,
  }
}
