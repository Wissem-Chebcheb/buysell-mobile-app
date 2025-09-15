/* eslint-disable @typescript-eslint/no-explicit-any */
import BottomSheet from '@gorhom/bottom-sheet'
import {
  useCancelUserCommandMutation,
  useCompleteUserCommandMutation,
  useGetUserDetailOrderByIdQuery,
  useReviewUserCommandMutation,
} from '@services/redux/features/order/orderApi'
import { convertDateToLocaleFormat } from '@utils/format'
import { Order, OrderDeliveyType, OrderStatusVersions } from '@Types/order.types'
import { useEffect, useMemo, useRef } from 'react'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import i18next, { t } from 'i18next'
import { io, Socket } from 'socket.io-client'
import { useAppSelector } from '@services/redux/hooks'
import { logError } from '@utils/firebase'
import { SocketRoom } from '@Types/chat.types'
const useOrderDetailScreenPresenter = ({
  route,
  navigation,
}: {
  route: any
  navigation: any
}) => {
  const lang = i18next.language
  const { orderId } = route.params as { orderId: string }
  const { data, isLoading } = useGetUserDetailOrderByIdQuery<{
    data: Order
    isLoading: boolean
  }>({ id: orderId }, { refetchOnMountOrArgChange: true })
  const cancelBottomSheetRef = useRef<BottomSheet>(null)
  const confirmBottomSheetRef = useRef<BottomSheet>(null)
  const reviewBottomSheetRef = useRef<BottomSheet>(null)
  const doneBottomSheetRef = useRef<BottomSheet>(null)
  const successBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['60%'], [])
  const doneSnapPoints = useMemo(() => ['50%'], [])
  const reviewSnapPoints = useMemo(() => ['90%'], [])

  const [cancelUserOrderMutation, { isLoading: cancelOrderIsLoading }] =
    useCancelUserCommandMutation()

  const [completeUserOrderMutation, { isLoading: completeOrderIsLoading }] =
    useCompleteUserCommandMutation()
  const [reviewUserOrderMutation, { isLoading: reviewOrderIsLoading }] =
    useReviewUserCommandMutation()

  const mapStatusToCreatedAt = (versions: OrderStatusVersions[]) => {
    if (!versions) return ''
    return versions.reduce(
      (acc, version) => {
        acc[version.status] = version.createdAt
        return acc
      },
      {} as { [key: string]: string }
    )
  }
  const statusMapDate = mapStatusToCreatedAt(data?.orderStatusVersions)

  const orderDeliveryType = (() => {
    if (data?.deliveryType === 2 && !data?.deliveryCompanyId) return OrderDeliveyType.PERSONAL
    if (data?.deliveryType === 0) return OrderDeliveyType.NONE
    return OrderDeliveyType.COMPANY
  })()

  const statusMapLabel = {
    canceled: t('seller_orders.canceled_user'),
    rejected: t('seller_orders.canceled_seller'),
    accepted: t('seller_orders.confirm_cmd'),
  }

  const statusMap = {
    canceled: 'canceled',
    rejected: 'rejected',
    accepted: 'accepted',
  }

  const step = (() => {
    switch (data?.status) {
      case 'reviewed':
      case 'completed':
      case 'delivered':
        return 4
      case 'send':
        return 3
      case 'received':
        return 2
      case 'accepted':
      case 'canceled':
      case 'rejected':
        return 1
      default:
        return 0
    }
  })()

  let detail = ''
  const address = data?.deliveryAddress

  if (address?.fullAddress) {
    const fullAddress = `${address?.fullAddress}, ${address.commune.name}, ${address.wilaya.name}`
    const dateSuffix =
      step === 4 ? ` . ${convertDateToLocaleFormat(statusMapDate[data?.status], lang)}` : '.'

    detail = fullAddress + dateSuffix
  }
  const steps = [
    {
      name: t('seller_orders.request_cmd'),
      detail: convertDateToLocaleFormat(data?.createdAt, lang),
    },
    {
      name: statusMapLabel?.[data?.status] || t('seller_orders.confirm_cmd'),
      detail: convertDateToLocaleFormat(
        statusMapDate[statusMap?.[data?.status] || 'accepted'],
        lang
      ),
    },
    ...(orderDeliveryType === OrderDeliveyType.COMPANY
      ? [
          {
            name: t('seller_orders.cmd_received'),
            detail: convertDateToLocaleFormat(statusMapDate['received'], lang),
          },
        ]
      : []),
    ...(orderDeliveryType !== OrderDeliveyType.NONE
      ? [
          {
            name: t('seller_orders.cmd_sent'),
            detail: convertDateToLocaleFormat(statusMapDate['send'], lang),
          },
        ]
      : []),
    {
      name:
        orderDeliveryType === OrderDeliveyType.NONE
          ? t('seller_orders.cmd_received_not_delivery')
          : t('seller_orders.cmd_delivered'),
      detail,
    },
  ]

  const storePicture = data?.store?.profilePath
    ? {
        uri: `${Config.BASE_URL}/${data?.store?.profilePath}`,
      }
    : EmptyImg

  const productPicture = data?.orderItems[0]?.offer?.pictures[0]
    ? {
        uri: `${Config.BASE_URL}/${data?.orderItems[0]?.offer?.pictures[0]?.path}`,
      }
    : EmptyImg

  const socketRef = useRef<Socket | null>(null)
  const token = useAppSelector((state) => state.auth.tokens?.accessToken?.token)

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
      storeId: room?.store?.id,
      seller: false,
    })
  }
  const navigateToDiscussion = async () => {
    try {
      // Emit createRoom event
      await socketRef?.current?.emit('createRoom', { sellerId: data?.store.id })
      // Define the event handler
      // Register the event handler once
      socketRef?.current?.off('newRoom', handleNewRoom) // Remove any previous handlers
      socketRef?.current?.on('newRoom', handleNewRoom)
    } catch (error) {
      logError(error)
    }
  }

  return {
    data,
    isLoading,
    reviewBottomSheetRef,
    cancelBottomSheetRef,
    confirmBottomSheetRef,
    doneBottomSheetRef,
    successBottomSheetRef,
    completeOrderIsLoading,
    step,
    steps,
    reviewSnapPoints,
    cancelOrderIsLoading,
    cancelUserOrderMutation,
    snapPoints,
    doneSnapPoints,
    orderId,
    orderDeliveryType,
    totalSteps: steps.length,
    completeUserOrderMutation,
    reviewUserOrderMutation,
    storePicture,
    productPicture,
    reviewOrderIsLoading,
    navigateToDiscussion,
    t,
  }
}

export default useOrderDetailScreenPresenter
