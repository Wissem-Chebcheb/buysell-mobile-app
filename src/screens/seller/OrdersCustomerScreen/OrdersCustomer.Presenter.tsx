import {
  useCreateParcelMutation,
  useGetStoreByCustomerStatusOrdersQuery,
  useUpdateStatusOrdersSellerMutation,
} from '@services/redux/features/order/orderApi'
import { useLayoutEffect, useRef, useState } from 'react'
import { t } from 'i18next'
import { NavigationProps, OrdersProps } from '@Types/global.types'
import { CreateParcelDto, Order } from '@Types/order.types'
import BottomSheet from '@gorhom/bottom-sheet'
import Toast from 'react-native-toast-message'
import { useAppSelector } from '@services/redux/hooks'
import { logError } from '@utils/firebase'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { exit } from '@utils/general'

export interface EndPointProps {
  isLoading: boolean
  error: any
  refetch: any
  data?: {
    data: Order[]
    meta: {
      hasNextPage: boolean
      itemCount: number
    }
  }
}

const UserOrdersCustomerPresenter = ({
  route,
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
  route: any
}) => {
  const { customerId, status, storeId, customerName, prioritizedCommandId } =
    route?.params || {}
  const { data: userState } = useAppSelector((state) => state.user)
  const sellerId = userState?.seller?.id ?? ''
  const [selectAll, setSelectAll] = useState<boolean>(false)
  const page = 1
  const {
    data: resp,
    refetch,
    isLoading,
    error,
  } = useGetStoreByCustomerStatusOrdersQuery({
    customerId,
    status,
    storeId,
    page,
    prioritizedCommandId,
  })
  const [updateOrders, { isLoading: loadingUpdateStatus }] =
    useUpdateStatusOrdersSellerMutation({})
  const [selecteds, setSelecteds] = useState<string[]>([])
  const RejectbottomSheetRef = useRef<BottomSheet>(null)
  const ActionbottomSheetRef = useRef<BottomSheet>(null)
  const [onDelivery, setOnDelivery] = useState(false)
  const [createParcelMutation, { isLoading: loadingCreateParcel }] = useCreateParcelMutation()
  const onChecked = (orderId: string) => {
    setSelecteds((prevSelected) => {
      if (prevSelected.some((selected) => selected === orderId)) {
        if (selecteds?.length - 1 === 0) {
          setSelectAll(false)
        }
        return prevSelected.filter((selected) => selected !== orderId)
      } else {
        if (selecteds?.length + 1 === resp?.data?.length) {
          setSelectAll(true)
        }
        return [...prevSelected, orderId]
      }
    })
  }

  const onSelectAll = () => {
    if (selectAll) {
      setSelectAll(false)
      setSelecteds([])
    } else {
      setSelectAll(true)
      const selectedOrders = resp?.data?.map((item: any) => item.id)
      setSelecteds(selectedOrders ?? [])
    }
  }
  useLayoutEffect(() => {
    if (!isLoading) {
      navigation?.setOptions({
        title: customerName?.trim() ? `${customerName}` : t('profile.my_orders'),
      })
    }
  }, [isLoading, navigation, customerName, t])
  const handleReject = async ({ reason }: { reason: string }) => {
    await updateOrders({ ordersId: selecteds, reason, status: 'rejected' }).unwrap()
    resetActionValue()
    RejectbottomSheetRef.current?.close()
    setSelecteds([])
    setSelectAll(false)
    Toast.show({
      type: 'success',
      text1: t('alerts.action_order'),
      visibilityTime: 4000,
    })
    // navigation.navigation.navigate('Orders')
  }
  const actionOrders = async () => {
    if (status === 'pending') {
      // if (onDelivery) {
      // await updateOrders({ ordersId: selecteds, status: 'send' }).unwrap()
      // } else {
      await updateOrders({ ordersId: selecteds, status: 'accepted' }).unwrap()
      // }
    } else if (status === 'accepted') {
      await updateOrders({ ordersId: selecteds, status: 'send' }).unwrap()
    } else if (status === 'send') {
      await updateOrders({ ordersId: selecteds, status: 'delivered' }).unwrap()
    }
    resetActionValue()
    exit(navigation)
  }
  const resetActionValue = () => {
    ActionbottomSheetRef.current?.close()
    setSelecteds([])
    setSelectAll(false)
    Toast.show({
      type: 'success',
      text1: t('alerts.action_order'),
      visibilityTime: 4000,
    })
  }
  const acceptebottomSheetRef = useRef<BottomSheet>(null)
  const createParcel = async (values: Order[]) => {
    try {
      const parcels: CreateParcelDto[] = values.map(
        (order) =>
          ({
            deliveryAddressId: order.deliveryAddress?.id,
            orderItemId: order.orderItems?.[0].id,
            userId: order.user.id,
          }) as CreateParcelDto
      )
      const data = await createParcelMutation({ parcels, sellerId }).unwrap()
      Toast.show({
        type: 'success',
        text1: t('alerts.action_order'),
        visibilityTime: 4000,
      })
      acceptebottomSheetRef.current?.close()
      setSelecteds([])
      setSelectAll(false)
    } catch (error) {
      logError(error)
      Toast.show({
        visibilityTime: 4000,
        type: 'error',
        text1: t('common.error'),
      })
    }
  }
  return {
    isLoading,
    data: resp?.data,
    selectAll,
    onSelectAll,
    onChecked,
    selecteds,
    itemCount: resp?.meta?.itemCount,
    RejectbottomSheetRef,
    ActionbottomSheetRef,
    handleReject,
    loadingRejectOrders: loadingUpdateStatus,
    isLoadingAction: loadingUpdateStatus,
    // isLoadingAction: loadingAction(),
    actionOrders,
    onDelivery,
    setOnDelivery,
    acceptebottomSheetRef,
    createParcel,
    loadingCreateParcel,
  }
}

export default UserOrdersCustomerPresenter
