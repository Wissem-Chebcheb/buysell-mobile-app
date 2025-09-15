import { OrderItemProps, StepProps } from '@Types/global.types'
import { OrderDeliveyType } from '@Types/order.types'
import { convertDateToLocaleFormat } from '@utils/format'
import { t } from 'i18next'
interface Props {
  order: OrderItemProps
  deliveryMode?: OrderDeliveyType
}

export const currentStepOrderHasNoDelivery = (status: string) => {
  const step2Statuses = new Set(['completed', 'delivered', 'reviewed', 'send', 'received'])
  const step1Statuses = new Set(['accepted', 'rejected', 'canceled'])
  if (step2Statuses.has(status)) return 4
  if (step1Statuses.has(status)) return 1
  return 0
}
export const currentStepOrderHasDelivery = (
  status: string,
  deliveryMode: OrderDeliveyType
) => {
  const step4 = new Set(['completed', 'delivered', 'reviewed'])
  const step3 = new Set(['send'])
  const step2 = new Set(['received'])
  const step1 = new Set(['accepted', 'rejected', 'canceled'])
  if (step4.has(status)) return deliveryMode === OrderDeliveyType.COMPANY ? 4 : 3
  if (step3.has(status)) return deliveryMode === OrderDeliveyType.COMPANY ? 3 : 2
  if (step2.has(status)) return 2
  if (step1.has(status)) return 1
  return 0
}

export const stepsOrderHasNoDelivery = ({ order }: Props): StepProps[] => {
  const currentStep = currentStepOrderHasNoDelivery(order?.status)
  return [
    {
      name: t('seller_orders.pending'),
      detail: currentStep === 0 ? convertDateToLocaleFormat(order?.createdAt, 'fr') : '',
    },
    {
      name: t('seller_orders.confirm_cmd'),
      detail: currentStep === 1 ? convertDateToLocaleFormat(order?.updatedAt, 'fr') : '',
    },
    {
      name: t('seller_orders.cmd_received_not_delivery'),
      detail: currentStep === 4 ? convertDateToLocaleFormat(order?.updatedAt, 'fr') : '',
    },
  ]
}
export const stepsOrderHasDelivery = ({ order, deliveryMode }: Props): StepProps[] => {
  const currentStep = currentStepOrderHasDelivery(order?.status, deliveryMode)
  return deliveryMode === OrderDeliveyType.COMPANY
    ? [
        ...(order?.historyParcelStatus
          ? order?.historyParcelStatus.map((item) => ({
              name: item?.status === 'pending' ? t('seller_orders.request_cmd') : item?.status,
              detail: convertDateToLocaleFormat(item?.dateTime, 'fr'),
            }))
          : [
              {
                name: t('seller_orders.request_cmd'),
                detail: convertDateToLocaleFormat(order?.createdAt, 'fr'),
              },
              {
                name: t('seller_orders.cmd_sent'),
                detail: false,
              },
            ]),
      ]
    : [
        {
          name: t('seller_orders.request_cmd'),
          detail: convertDateToLocaleFormat(order?.createdAt, 'fr'),
        },
        {
          name:
            order?.status == 'canceled'
              ? t('seller_orders.canceled_user')
              : order?.status == 'rejected'
                ? t('seller_orders.canceled_seller')
                : t('seller_orders.confirm_cmd'),
          detail: currentStep == 1 ? convertDateToLocaleFormat(order?.updatedAt, 'fr') : '',
        },
        {
          name: t('seller_orders.cmd_sent'),
          detail: currentStep == 2 ? convertDateToLocaleFormat(order?.updatedAt, 'fr') : '',
        },
        {
          name: t('seller_orders.cmd_delivered'),
          detail: currentStep == 3 ? convertDateToLocaleFormat(order?.updatedAt, 'fr') : '',
        },
      ]
}

export const stepsParams = ({ deliveryMode, order }: Props) => {
  return {
    steps:
      deliveryMode !== OrderDeliveyType.NONE
        ? stepsOrderHasDelivery({ order, deliveryMode })
        : stepsOrderHasNoDelivery({ order }),
    currentStep:
      deliveryMode !== OrderDeliveyType.NONE
        ? currentStepOrderHasDelivery(order?.status, deliveryMode)
        : currentStepOrderHasNoDelivery(order?.status),
  }
}
