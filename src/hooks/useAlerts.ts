import { useGetUserAlertsQuery } from '@services/redux/features/user/userApi'
import { useAppSelector } from '@services/redux/hooks'

export const useAlerts = () => {
  const { loggedin } = useAppSelector((state) => state.auth)
  const { isSeller, data: userData } = useAppSelector((state) => state.user)
  const seller = userData?.seller
  const storeId = seller?.stores[0].id

  const {
    data: alertData,
    refetch: alertRefetch,
    isLoading: isLoadingAlerts,
  } = useGetUserAlertsQuery(
    { storeId: isSeller ? storeId : undefined },
    { refetchOnMountOrArgChange: true, skip: !loggedin }
  )
  return {
    messagesCount: alertData?.unreadMessagesByRoomCount as number,
    notificationsCount: alertData?.unSeenNotificationsCount as number,
    loggedin,
    isLoadingAlerts,
    alertRefetch,
  }
}
