/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import {
  useEnableProductMutation,
  useGetSellerProductDetailQuery,
} from '@services/redux/features/product/productApi'
import { SellerProductDetail } from '@Types/offer.types'
import BottomSheet from '@gorhom/bottom-sheet'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '@services/redux/hooks'
import Toast from 'react-native-toast-message'
export default function useProductSellerDetailPresenter({ route }: { route: any }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>()
  const bottomSheetRef = useRef<BottomSheet>(null)

  const { data: userState } = useAppSelector((state) => state.user)

  const statusBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])
  const { t } = useTranslation()
  const handleSheetChanges = useCallback((index: number) => {}, [])

  const [enableProductMutation] = useEnableProductMutation()

  const onToggleDisabled = async () => {
    if (data?.hasActiveOrders) {
      Toast.show({
        text1: t('seller_offers.active_orders'),
        type: 'error',
        visibilityTime: 4000,
      })
      return
    }
    if (isDisabled) {
      statusBottomSheetRef.current?.snapToIndex(0)
      //setIsDisabled(!isDisabled)
    } else {
      await enableProductMutation({ id: data?.offer?.offer_id }).unwrap()
      setIsDisabled(!isDisabled)
    }
  }

  const { id } = route.params

  const { data, isLoading } = useGetSellerProductDetailQuery<{
    data: { offer: SellerProductDetail }
    isLoading: boolean
  }>({ id }, { refetchOnMountOrArgChange: true, skip: !id })
  useEffect(() => {
    if (data) {
      data?.offer?.offer_status == 'active' && setIsDisabled(true)
    }
  }, [data])
  const confirmationEditRef = useRef<BottomSheet>(null)
  return {
    isLoading,
    isDisabled,
    setIsDisabled,
    onToggleDisabled,
    id,
    offer: data?.offer,
    hasActiveOrders: data?.hasActiveOrders,
    statusBottomSheetRef,
    bottomSheetRef,
    snapPoints,
    handleSheetChanges,
    selectedProductId,
    setSelectedProductId,
    t,
    statusSeller: userState?.seller?.status,
    confirmationEditRef,
  }
}
