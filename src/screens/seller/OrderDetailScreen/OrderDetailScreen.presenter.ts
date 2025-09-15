/* eslint-disable @typescript-eslint/no-explicit-any */
import BottomSheet from '@gorhom/bottom-sheet'
import {
  useAcceptOrderSellerMutation,
  useCreateParcelMutation,
  useDeliverOrderSellerMutation,
  useGetParcelByOrderQuery,
  useGetSellerDetailOrderByIdQuery,
  useGetSlipTrackingQuery,
  useReceivedOrderSellerMutation,
  useRejectOrderSellerMutation,
  useSendOrderSellerMutation,
} from '@services/redux/features/order/orderApi'
import { useMemo, useRef, useState } from 'react'
import { useAppSelector } from '@services/redux/hooks'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { sellerTransactions } from '@utils/constants'
import Toast from 'react-native-toast-message'
import { CreateParcelDto, Order, OrderDeliveyType, SlipItem } from '@Types/order.types'
import RNFS from 'react-native-fs'
import FileViewer from 'react-native-file-viewer'
import { Buffer } from 'buffer'
import { Linking, Platform } from 'react-native'
import axios from 'axios'
import Config from 'react-native-config'
import { stepsParams } from './data'
import { PermissionsAndroid } from 'react-native'
import { logError } from '@utils/firebase'

const useOrderDetailScreenPresenter = ({
  route,
  navigation,
}: {
  route: any
  navigation: NavigationProp<ParamListBase>
}) => {
  const { orderId } = route.params as { orderId: string }
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  const storeId = isSeller?.stores?.[0]?.id
  const { t } = useTranslation()
  const {
    data,
    isLoading,
    refetch: refetchOrder,
  } = useGetSellerDetailOrderByIdQuery(
    {
      id: orderId,
      sellerId: storeId,
    },
    { refetchOnMountOrArgChange: true }
  )
  const { data: parcel, error } = useGetParcelByOrderQuery({ orderId }, { skip: !orderId })
  const cancelBottomSheetRef = useRef<BottomSheet>(null)
  const reasonBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['55%'], [])

  const [acceptOrderMutation, { isLoading: acceptOrderIsLoading }] =
    useAcceptOrderSellerMutation()

  const [sendOrderMutation, { isLoading: sendOrderIsLoading }] = useSendOrderSellerMutation()
  const [receiveOrderMutation, { isLoading: receiveOrderIsLoading }] =
    useReceivedOrderSellerMutation()

  const [deliverOrderMutation, { isLoading: deliverOrderIsLoading }] =
    useDeliverOrderSellerMutation()

  const [rejectOrderMutation, { isLoading: rejectOrderIsLoading }] =
    useRejectOrderSellerMutation()
  const isValidateSeller = () => {
    if (!sellerTransactions.includes(isSeller?.status ?? '')) {
      Toast.show({
        type: 'error',
        text1: t('seller_offers.denied_transactions'),
        visibilityTime: 4000,
      })
      return false
    }
    return true
  }

  const orderDeliveryMode = (() => {
    if (data?.deliveryType === 2 && !data?.deliveryCompanyId) return OrderDeliveyType.PERSONAL
    if (data?.deliveryType === 0) return OrderDeliveyType.NONE
    return OrderDeliveyType.COMPANY
  })()
  const [createParcelMutation, { isLoading: loadingCreateParcel }] = useCreateParcelMutation()

  const buttonsData = [
    {
      step: 0,
      text: t('seller_orders.reject_cmd'),
      onPress: () => {
        if (!isValidateSeller()) return
        cancelBottomSheetRef?.current?.snapToIndex(0)
      },
      loading: false,
      cancel: true,
    },
    {
      step: 0,
      text: t('seller_orders.accept_cmd'),
      onPress: () => {
        if (!isValidateSeller()) return
        data?.deliveryCompanyId
          ? createParcel(data)
          : acceptOrderMutation({ orderId: orderId, sellerId: storeId })
      },
      loading: data?.deliveryCompanyId ? loadingCreateParcel : acceptOrderIsLoading,
      cancel: false,
    },
    {
      step: 1,
      text:
        data?.status == 'rejected' || data?.status == 'canceled'
          ? t('seller_orders.back_cmd')
          : orderDeliveryMode === OrderDeliveyType.NONE
            ? t('seller_orders.mark_as_received')
            : t('seller_orders.sent_cmd'),
      onPress: () => {
        if (data?.status == 'rejected' || data?.status == 'canceled') {
          navigation.navigate('Orders')
        } else {
          if (!isValidateSeller()) return
          orderDeliveryMode === OrderDeliveyType.NONE
            ? receiveOrderMutation({
                orderId: orderId,
                sellerId: storeId,
              })
            : sendOrderMutation({
                orderId: orderId,
                sellerId: storeId,
              })
        }
      },
      loading:
        orderDeliveryMode === OrderDeliveyType.NONE
          ? receiveOrderIsLoading
          : sendOrderIsLoading,
      cancel: false,
    },
    {
      step: 2,
      text: t('seller_orders.deliver_cmd'),
      onPress: () => {
        if (!isValidateSeller()) return
        deliverOrderMutation({ orderId: orderId, sellerId: storeId })
      },
      loading: deliverOrderIsLoading,
      cancel: false,
    },
    {
      step: 3,
      text:
        orderDeliveryMode === OrderDeliveyType.COMPANY
          ? t('seller_orders.deliver_cmd')
          : t('seller_orders.back_cmd'),
      onPress: () => {
        if (!isValidateSeller()) return
        orderDeliveryMode === OrderDeliveyType.PERSONAL && navigation.navigate('Orders')
      },
      loading: deliverOrderIsLoading,
      cancel: false,
    },
    {
      step: 4,
      text: t('seller_orders.back_cmd'),
      onPress: () => {
        navigation.navigate('Orders')
      },
      loading: false,
      cancel: false,
    },
  ]
  const [slip, setSlip] = useState<SlipItem>({ size: 'small', trackingId: null })
  const { data: slipParcel, error: errorParcel } = useGetSlipTrackingQuery(
    {
      sellerId: isSeller?.id ?? '',
      size: slip.size,
      trackingId: slip.trackingId,
    },
    { skip: !slip.trackingId }
  )
  const { tokens } = useAppSelector((state) => state.auth)
  const [loadingSlip, setLoadingSlip] = useState(false)
  const printSlip = async (modal: 1 | 2) => {
    const granted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
    )
    if (!granted) {
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE)
    }
    setLoadingSlip(true)
    try {
      const trackingId = parcel?.deliveryParcel?.trackingId
      const response = await axios.get(
        `${Config.BASE_URL}/api/v1/parcel/seller/${isSeller?.id}/tracking/${trackingId}/size/${modal === 1 ? 'small' : 'large'}/slip`,
        {
          headers: { Authorization: `Bearer ${tokens?.accessToken?.token}` },
          responseType: 'arraybuffer',
        }
      )
      const base64 = Buffer.from(response.data).toString('base64')
      const filePath =
        Platform.OS === 'ios'
          ? `${RNFS.DocumentDirectoryPath}/${trackingId}_slip.pdf`
          : `${RNFS.DownloadDirectoryPath}/${trackingId}_slip.pdf`
      await RNFS.writeFile(filePath, base64, 'base64')
      await FileViewer.open(filePath, {
        showOpenWithDialog: true,
        showAppsSuggestions: true,
      })
      setTimeout(async () => {
        const fileExists = await RNFS.exists(filePath)
        if (fileExists) {
          RNFS.unlink(filePath).catch((error) => {
            logError(error)
          })
        }
      }, 1000)
    } catch (error) {
      logError(error)
      Toast.show({
        visibilityTime: 4000,
        type: 'error',
        text1: t('common.error'),
      })
    }
    setLoadingSlip(false)
  }
  const createParcel = async (order: Order) => {
    try {
      const parcels: CreateParcelDto[] = [
        {
          deliveryAddressId: order.deliveryAddress?.id,
          orderItemId: order.orderItems?.[0].id,
          userId: order.user.id,
        } as CreateParcelDto,
      ]
      await createParcelMutation({ parcels, sellerId: isSeller?.id }).unwrap()
      refetchOrder()
      Toast.show({
        type: 'success',
        text1: t('alerts.action_order'),
        visibilityTime: 4000,
      })
    } catch (error) {
      logError(error)
      Toast.show({
        visibilityTime: 4000,
        type: 'error',
        text1: t('common.error'),
      })
    }
  }
  const { currentStep, steps } = stepsParams({ order: data, deliveryMode: orderDeliveryMode })
  const filteredButtons = buttonsData.filter((button) => button.step === currentStep)
  return {
    orderId,
    steps,
    acceptOrderMutation,
    acceptOrderIsLoading,
    sendOrderIsLoading,
    sendOrderMutation,
    rejectOrderIsLoading,
    rejectOrderMutation,
    data,
    isSeller,
    snapPoints,
    deliverOrderMutation,
    deliverOrderIsLoading,
    isLoading,
    step: currentStep,
    cancelBottomSheetRef,
    reasonBottomSheetRef,
    buttonsData,
    filteredButtons,
    t,
    printSlip,
    loadingSlip,
    orderDeliveryMode,
  }
}

export default useOrderDetailScreenPresenter
