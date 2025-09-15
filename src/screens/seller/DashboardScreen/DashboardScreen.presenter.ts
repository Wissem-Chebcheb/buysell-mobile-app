/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetProductForSellerQuery } from '@services/redux/features/product/productApi'
import {
  useGetSellerStatusQuery,
  useGetStoreReviewsQuery,
  useGetStoreStatsQuery,
} from '@services/redux/features/seller/sellerApi'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { useCallback, useEffect, useState } from 'react'
import {
  useGetSellerCompletedCustomersQuery,
  useGetSellerTasksQuery,
} from '@services/redux/features/order/orderApi'
import { useTranslation } from 'react-i18next'
import { CustomerData } from '@Types/order.types'
import { PaginationMeta } from '@Types/global.types'
import { useFocusEffect } from '@react-navigation/native'
import { setUser } from '@services/redux/features/user/userSlice'

export default function useDashboardScreenPresenter({ navigation }) {
  const userState = useAppSelector((state) => state.user)
  const seller = userState.data?.seller

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()
  const PAGE = 1
  const storeId = seller?.stores?.[0]?.id
  const dispatch = useAppDispatch()
  const {
    data: statusSeller,
    error,
    isLoading: loadingStatus,
    refetch: refreshStatus,
  } = useGetSellerStatusQuery({ id: seller?.id })
  const { data: storeStats, refetch: refetchStats } = useGetStoreStatsQuery(
    { id: storeId },
    { refetchOnMountOrArgChange: true }
  )
  const {
    data,
    isLoading,
    refetch: refetchProducts,
  } = useGetProductForSellerQuery(
    { id: storeId, page: PAGE },
    { refetchOnMountOrArgChange: true }
  )
  const {
    data: taskData,
    isLoading: taskIsLoading,
    refetch: refetchTasks,
  } = useGetSellerTasksQuery(
    { sellerId: storeId, amount: 5, page: PAGE },
    { refetchOnMountOrArgChange: true }
  )
  const { data: sellerReviews } = useGetStoreReviewsQuery({ id: storeId, page: 1 })
  const {
    data: customersData,
    isLoading: customersIsLoading,
    refetch: refetchCustomers,
  } = useGetSellerCompletedCustomersQuery<{
    data: { data: CustomerData[]; meta: PaginationMeta }
    isLoading: boolean
  }>(
    { sellerId: storeId, amount: 5, page: PAGE },
    { refetchOnMountOrArgChange: true, skip: !storeId }
  )
  useFocusEffect(
    useCallback(() => {
      navigation.addListener('blur', () => {
        refreshStatus()
      })
      if (data) {
        setProducts(data.offers)
        setLoading(isLoading)
      }
      if (statusSeller?.status !== seller?.status) {
        dispatch(
          setUser({
            user: {
              ...userState.data,
              seller: {
                ...userState.data?.seller,
                status: statusSeller?.status,
              },
            },
          })
        )
      }
    }, [data, statusSeller, navigation])
  )
  const refreshScreen = () => {
    refetchCustomers()
    refetchProducts()
    refetchTasks()
    refreshStatus()
    refetchStats()
  }
  const getMessageAlertSeller = () => {
    switch (seller?.status) {
      case 'without_document':
        return t('seller_alert.without_document')
      case 'pending':
        return t('seller_alert.pending')
      case 'processing':
        return t('seller_alert.processing')
      default:
        return t('seller_alert.rejected')
    }
  }
  const SellerHasAlert = () => {
    return ['without_document', 'pending', 'processing', 'rejected'].includes(
      seller?.status ?? ''
    )
  }
  return {
    data,
    storeStats,
    products,
    loading,
    seller,
    taskData,
    taskIsLoading,
    customers: customersData?.data,
    customersIsLoading,
    t,
    refreshScreen,
    SellerHasAlert,
    getMessageAlertSeller,
    averageRating: sellerReviews?.averageRating || 0,
  }
}
