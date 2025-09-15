import BottomSheet from '@gorhom/bottom-sheet'
import { t } from 'i18next'
import { RefObject } from 'react'

export interface ActionsProps {
  btn1?: {
    title: string
    press: () => void
  }
  btn2?: {
    title: string
    press: () => void
  }
  btn3?: {
    title: string
    press: () => void
  }
}
export const ListActions = ({
  status,
  RejectbottomSheetRef,
  ActionbottomSheetRef,
  acceptebottomSheetRef,
  actionOnDelivery,
  hadDeliveryCompany,
}: {
  status: string
  hadDeliveryCompany?: boolean
  RejectbottomSheetRef: RefObject<BottomSheet>
  ActionbottomSheetRef: RefObject<BottomSheet>
  acceptebottomSheetRef: RefObject<BottomSheet>
  actionOnDelivery: () => void
}): ActionsProps => {
  const btnCancel = {
    title: t('seller_orders.reject_cmd'),
    press: () => RejectbottomSheetRef.current?.snapToIndex(0),
  }
  switch (status) {
    case 'send':
      return {
        btn1: {
          title: t('seller_orders.deliver_cmd'),
          press: () => ActionbottomSheetRef.current?.snapToIndex(0),
        },
      }
    case 'accepted':
      return {
        btn1: {
          title: t('seller_orders.sent_cmd'),
          press: () => ActionbottomSheetRef.current?.snapToIndex(0),
        },
      }
    case 'rejected':
      return {}
    case 'delivered':
      return {}
    case 'canceled':
      return {}
    case 'completed':
      return {}
    case 'reviewed':
      return {}
    default:
      return {
        btn1: {
          title: t('seller_orders.accept_cmd'),
          press: () =>
            hadDeliveryCompany
              ? acceptebottomSheetRef.current?.snapToIndex(0)
              : ActionbottomSheetRef.current?.snapToIndex(0),
        },
        // btn3: {
        //   title: t('seller_orders.delivered_order'),
        //   press: () => {
        //     actionOnDelivery()
        //     ActionbottomSheetRef.current?.snapToIndex(0)
        //   },
        // },
        btn2: btnCancel,
      }
  }
}
