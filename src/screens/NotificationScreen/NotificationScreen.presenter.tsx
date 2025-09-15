/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import {
  useGetNotificationsQuery,
  useSeeNotificationMutation,
} from '@services/redux/features/user/userApi'
import { useAppSelector } from '@services/redux/hooks'
import { NotificationData } from '@Types/notification.types'
import { t } from 'i18next'
import { useAlerts } from '@hooks/useAlerts'

interface Props {
  navigation: NavigationProp<ParamListBase>
}
const useNotificationScreenPresenter = ({ navigation }: Props) => {
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  const [page, setPage] = useState<number>(1)
  const { isSeller } = useAppSelector((state) => state.user)
  const { alertRefetch } = useAlerts()
  const { data, isLoading, isFetching, refetch } = useGetNotificationsQuery(
    { receiverType: isSeller ? 'seller' : 'client', page, amount: 10, sortBy: 'DESC' },
    { refetchOnMountOrArgChange: true }
  )
  const [forceLoading, setForceLoading] = useState(true)
  const [seeNotification, { isLoading: isLoadingSeeNotification }] =
    useSeeNotificationMutation()

  useEffect(() => {
    if (data?.notifications && !isLoading && !isFetching) {
      setNotifications((prev) =>
        page === 1 ? data.notifications : [...prev, ...data.notifications]
      )
      setForceLoading(false)
    }
  }, [data, page])
  const NotificationsRefetch = () => {
    setForceLoading(true)
    setPage(1)
    refetch()
  }

  const loadMore = () => {
    if (!isLoading && !isFetching && page < data?.totalPages) {
      setPage((prev) => prev + 1)
    }
  }
  const initialeState = () => {
    setNotifications([])
    setPage(1)
  }
  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )
  const navigateTo = async ({
    notification_id,
    notification_title,
    notification_target_type,
    notification_target_id,
    notification_seen_at,
    user_id,
    order_status,
    order_id,
    notification_type,
  }: {
    notification_id: string
    notification_title: string
    notification_target_type: string
    notification_target_id: string
    notification_seen_at?: string
    user_id?: string
    order_status?: string
    order_id?: string
    notification_type?: string
  }) => {
    if (notification_id && !notification_seen_at) {
      await seeNotification({ id: notification_id }).unwrap()
      alertRefetch()
      initialeState()
    }
    switch (notification_target_type) {
      case 'order': {
        let targetScreen: string

        if (isSeller && order_status !== 'completed' && order_status !== 'reviewed') {
          targetScreen = 'OrderSellerDetail'
        } else {
          targetScreen = isSeller ? 'OrderSellerDetail' : 'OrderDetail'
        }

        return navigation.navigate(targetScreen, {
          orderId: notification_target_id,
        })
      }
      case 'offer':
        return navigation.navigate('ProductSellerDetail', { id: notification_target_id })

      case 'seller':
        return navigation.navigate('Home')

      default:
        return
    }
  }

  return {
    notifications,
    NotificationsRefetch,
    loadMore,
    navigateTo,
    isLoading: isLoading || isLoadingSeeNotification,
    isFetching,
    t,
    forceLoading,
  }
}

export default useNotificationScreenPresenter
