/* eslint-disable @typescript-eslint/no-explicit-any */
import { OrderOption, OrdersProps, TabItem } from '@Types/global.types'
import { Order } from '@Types/order.types'
import {
  useGetParcelsQuery,
  useGetSellerCustomersQuery,
  useGetSellerOrdersQuery,
} from '@services/redux/features/order/orderApi'
import { useAppSelector } from '@services/redux/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SelectDropdown from 'react-native-select-dropdown'
import BottomSheet from '@gorhom/bottom-sheet'
import { useGetAllWilayasQuery } from '@services/redux/features/cities/citiesApi'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { loadMoreData, refreshData } from '@utils/general'
import { FlatList } from 'react-native'
import { t } from 'i18next'

export const statusOrders = (): OrderOption[] => [
  {
    label: t('seller_orders.pending'),
    value: 'pending',
  },
  {
    label: t('seller_orders.accepted'),
    value: 'accepted',
  },
  {
    label: t('seller_orders.received'),
    value: 'received',
  },
  {
    label: t('seller_orders.send'),
    value: 'send',
  },
  {
    label: t('seller_orders.delivered'),
    value: 'delivered',
  },
  {
    label: t('seller_orders.canceled'),
    value: 'canceled',
    isCompleted: true,
  },
  {
    label: t('seller_orders.rejected'),
    value: 'rejected',
    isCompleted: true,
  },
  {
    label: t('seller_orders.completed'),
    value: 'completed',
    isCompleted: true,
  },
  {
    label: t('seller_orders.reviewed'),
    value: 'reviewed',
    isCompleted: true,
  },
]

export const sortItems = (): OrderOption[] => [
  {
    label: t('seller_orders.sort_newest'),
    value: 'DESC',
  },
  {
    label: t('seller_orders.sort_oldest'),
    value: 'ASC',
  },
]
const useOrderScreenPresenter = ({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) => {
  const [activeTab, setActiveTab] = useState<number>(1)
  const typeDropdownRef = useRef<SelectDropdown>(null)
  const { t } = useTranslation()
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  const [customerSelected, setCustomerSelected] = useState<Array<string>>([])
  const [customerFilter, setCustomerFilter] = useState<Array<string>>([])
  const [wilayaSelected, setWilayaSelected] = useState<Array<string>>([])
  const [wilayaFilter, setWilayaFilter] = useState<Array<string>>([])
  const [pageParcels, setPageParcels] = useState(1)
  const [parcels, setParcels] = useState([])
  const [orderBy, setOrderBy] = useState('DESC')
  const {
    data: parcelsQuery,
    isLoading: loadingParcels,
    refetch: refetchParcels,
    isFetching: fetchingParcels,
  } = useGetParcelsQuery(
    { page: pageParcels, sellerId: isSeller?.id ?? '' },
    { skip: !isSeller?.id }
  )
  const [page, setPage] = useState(1)
  const [pageCompleted, setPageCompleted] = useState(1)
  const [statusSelected, setStatusSelected] = useState<OrderOption[]>(statusOrders())
  const [statusFilter, setStatusFilter] = useState<OrderOption[]>(statusOrders())

  const toggleStatus = (value: OrderOption) => {
    setStatusSelected((prev) => {
      const exists = prev.some((s) => s.value === value.value)
      if (exists) {
        return prev.filter((s) => s.value !== value.value)
      } else {
        return [...prev, value]
      }
    })
  }
  const orderIsSelected = (newValue: string) => {
    return statusSelected.some((s) => s.value === newValue)
  }
  const { data, isLoading, isFetching, refetch, error } = useGetSellerOrdersQuery({
    sellerId: isSeller?.stores[0].id,
    ...(customerFilter.length > 0 && { userIds: customerFilter.join(',') }),
    ...(wilayaFilter.length > 0 && { wilayaCodes: wilayaFilter.join(',') }),
    status: statusFilter.filter((s) => !s?.isCompleted).map((s) => s.value),
    orderShowType: 'in_progress',
    page,
    orderBy,
  })
  const {
    data: dataCompleted,
    isLoading: loadingCompleted,
    isFetching: fetchingCompleted,
    refetch: refetchCompleted,
    error: errorCompleted,
  } = useGetSellerOrdersQuery({
    sellerId: isSeller?.stores[0].id,
    ...(customerFilter.length > 0 && { userIds: customerFilter.join(',') }),
    ...(wilayaFilter.length > 0 && { wilayaCodes: wilayaFilter.join(',') }),
    status: statusFilter.filter((s) => s?.isCompleted).map((s) => s.value),
    page: pageCompleted,
    orderBy,
  })
  const { data: customersData } = useGetSellerCustomersQuery({
    sellerId: isSeller?.stores[0].id,
  })
  const { data: wilayasData } = useGetAllWilayasQuery({})
  const [orders, setOrders] = useState<Order[]>([])
  const [completedOrders, setCompletedOrders] = useState<any[]>([])
  const bottomSheetRef = useRef<BottomSheet>(null)
  const sortBottomSheetRef = useRef<BottomSheet>(null)
  const filterSnapPoints = activeTab === 1 ? ['80%'] : ['70%']
  // 1. Orders (en cours)
  useFocusEffect(
    useCallback(() => {
      if (data?.orders && !isLoading && !isFetching) {
        setOrders((prev) => (page === 1 ? data.orders : [...prev, ...data.orders]))
      }
    }, [data, page])
  )

  useFocusEffect(
    useCallback(() => {
      if (dataCompleted?.orders && !loadingCompleted && !fetchingCompleted) {
        setCompletedOrders((prev) =>
          pageCompleted === 1 ? dataCompleted.orders : [...prev, ...dataCompleted.orders]
        )
      }
    }, [dataCompleted, pageCompleted])
  )
  const flatListRef = useRef<FlatList>(null)

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      flatListRef.current?.scrollToOffset({ animated: false, offset: 0 })
      page! == 1 ? setPage(1) : refetch()
      pageCompleted !== 1 ? setPageCompleted(1) : refetchCompleted()
      pageParcels !== 1 ? setPageParcels(1) : refetchParcels()
    })
    return unsubscribe
  }, [navigation])
  useFocusEffect(
    useCallback(() => {
      refetchParcels()
      if (parcelsQuery?.parcels && !loadingParcels && !fetchingParcels) {
        setParcels((prev) =>
          pageParcels === 1 ? parcelsQuery.parcels : [...prev, ...parcelsQuery.parcels]
        )
      }
    }, [parcelsQuery?.parcels, pageParcels])
  )

  const handleReset = () => {
    setCustomerSelected([])
    setWilayaSelected([])
    setWilayaFilter([])
    setCustomerFilter([])
    setStatusFilter(statusOrders())
    setStatusSelected(statusOrders())
    bottomSheetRef.current?.close()
  }
  const handleFilter = () => {
    setStatusFilter(statusSelected)
    setWilayaFilter(wilayaSelected)
    setCustomerFilter(customerSelected)
    bottomSheetRef.current?.close()
  }
  const items: TabItem[] = [
    { id: 1, label: t('seller_orders.pending_tab') },
    { id: 3, label: t('seller_orders.tracking') },
    { id: 2, label: t('seller_orders.history') },
  ]
  const handleChange = (id: string, type?: string) => {
    type === 'wilaya' ? setWilayaSelected([`${id}`]) : setCustomerSelected([id])
  }
  const refreshScreenParcels = async () => {
    await refreshData({ refetch: refetchParcels, setPage: setPageParcels })
  }
  const loadMoreParcels = () =>
    loadMoreData({
      isFetching: fetchingParcels,
      page: pageParcels,
      setPage: setPageParcels,
      totalPages: parcelsQuery?.totalPages ?? 1,
    })
  const refreshScreen = () => {
    page !== 1 ? setPage(1) : refetch()
    pageCompleted !== 1 ? setPageCompleted(1) : refetchCompleted()
    pageParcels !== 1 ? setPageParcels(1) : refetchParcels()
  }
  const loadMore = () =>
    loadMoreData({
      isFetching: isFetching,
      page,
      setPage,
      totalPages: data?.totalPages ?? 1,
    })
  const loadMoreCompleted = () =>
    loadMoreData({
      isFetching: fetchingCompleted,
      page: pageCompleted,
      setPage: setPageCompleted,
      totalPages: dataCompleted?.totalPages ?? 1,
    })

  const handleSort = (value: string) => {
    setOrderBy(value)
  }
  return {
    data,
    activeTab,
    setActiveTab,
    setCompletedOrders,
    completedOrders,
    isLoading,
    typeDropdownRef,
    refetch,
    orders,
    items,
    t,
    handleChange,
    customerSelected,
    customersData,
    filterSnapPoints,
    bottomSheetRef,
    handleReset,
    wilayasData,
    wilayaSelected,
    isFetching,
    refreshScreen,
    loadMore,
    parcels,
    loadMoreParcels,
    refreshScreenParcels,
    fetchingParcels,
    loadingParcels,
    loadMoreCompleted,
    fetchingCompleted,
    loadingCompleted,
    flatListRef,
    statusSelected,
    toggleStatus,
    listStatus: statusOrders(),
    orderIsSelected,
    handleFilter,
    handleSort,
    sortOrders: sortItems(),
    sortBottomSheetRef,
    orderBy,
  }
}

export default useOrderScreenPresenter
