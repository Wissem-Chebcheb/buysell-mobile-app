/* eslint-disable @typescript-eslint/no-explicit-any */
import { TabItem } from '@Types/global.types'
import { Order } from '@Types/order.types'
import { useFocusEffect } from '@react-navigation/native'
import { useGetUserOrdersQuery } from '@services/redux/features/order/orderApi'
import { RootState } from '@services/redux/store'
import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

const useOrderScreenPresenter = () => {
  const [activeTab, setActiveTab] = useState<number>(1)
  const [searchText, setSearchText] = useState<string>('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageCompleted, setPageCompleted] = useState(1)
  const { data, isLoading, refetch, isFetching } = useGetUserOrdersQuery<{
    data: { totalPages: number; orders: Order[] }
    isLoading: boolean
    isFetching: boolean
  }>(
    {
      searchQuery: debouncedQuery.toLowerCase(),
      page,
      status: ['accepted', 'delivered', 'received', 'pending', 'send'],
    },
    {
      refetchOnMountOrArgChange: true,
    }
  )
  const {
    data: dataCompleted,
    isLoading: loadingCompleted,
    refetch: refetchCompleted,
    isFetching: fetchingCompleted,
  } = useGetUserOrdersQuery<{
    data: { totalPages: number; orders: Order[] }
    isLoading: boolean
    isFetching: boolean
  }>(
    {
      searchQuery: debouncedQuery.toLowerCase(),
      page: pageCompleted,
      status: ['canceled', 'completed', 'rejected', 'reviewed'],
    },
    {
      refetchOnMountOrArgChange: true,
    }
  )
  const [orders, setOrders] = useState<Order[]>([])
  const [completedOrders, setCompletedOrders] = useState<Order[]>([])
  const { t } = useTranslation()
  const authState = useSelector((state: RootState) => state.auth)
  // useEffect(() => {
  //   if (productData?.products && !loadingProduct && !fetchingProducts) {
  //     setProducts((prevProducts) =>
  //       paginateProducts === 1
  //         ? productData.products
  //         : [...prevProducts, ...productData.products]
  //     )
  //   }
  // }, [productData, paginateProducts])
  useEffect(() => {
    if (data && !isLoading && !isFetching) {
      const dataProcess = data?.orders
      setOrders((prevOrders) => (page === 1 ? dataProcess : [...prevOrders, ...dataProcess]))
    }
  }, [data, isLoading, isFetching])
  useEffect(() => {
    if (dataCompleted && !loadingCompleted && !fetchingCompleted) {
      const completed = dataCompleted?.orders
      setCompletedOrders((prevOrders) =>
        pageCompleted === 1 ? completed : [...prevOrders, ...completed]
      )
    }
  }, [dataCompleted, fetchingCompleted, loadingCompleted])
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchText)
    }, 500)

    return () => {
      clearTimeout(handler)
    }
  }, [searchText])

  const items: TabItem[] = [
    { id: 1, label: t('tab_switcher.order_inprogress') },
    { id: 2, label: t('tab_switcher.order_completed') },
  ]
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchText(searchText)
    }, 1000)

    return () => clearTimeout(handler) // Cleanup on unmount or new input
  }, [searchText])
  const onChangeSearch = (value: string) => {
    setSearchText(value)
  }
  const loadMore = () => {
    if (!isLoading && !isFetching && page < data?.totalPages) {
      setPage((prev) => prev + 1)
    }
  }
  const loadMoreCompleted = () => {
    if (!loadingCompleted && !fetchingCompleted && pageCompleted < dataCompleted?.totalPages) {
      setPageCompleted((prev) => prev + 1)
    }
  }
  const refreshOrders = () => {
    setPage(1)
    setPageCompleted(1)
    refetch()
    refetchCompleted()
  }
  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )
  return {
    refreshOrders,
    loadMore,
    data,
    activeTab,
    setActiveTab,
    setCompletedOrders,
    completedOrders,
    isLoading,
    refetch,
    orders,
    items,
    t,
    searchText,
    onChangeSearch,
    loggedin: authState.loggedin,
    isFetching,
    loadMoreCompleted,
    fetchingCompleted,
    loadingCompleted,
  }
}

export default useOrderScreenPresenter
