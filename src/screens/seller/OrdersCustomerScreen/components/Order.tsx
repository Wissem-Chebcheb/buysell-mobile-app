import { NavigationProps, OrdersProps } from '@Types/global.types'
import { Order as OrderType } from '@Types/order.types'
import React from 'react'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import { t } from 'i18next'
import OrderItem from '@components/OrderItem'
const Order = ({
  item,
  navigation,
  selecteds,
  onChecked,
}: {
  selecteds: string[]
  onChecked: (id: string) => void
  item: OrderType
  navigation: NavigationProps
}) => {
  return (
    <OrderItem
      total={item?.priceDetails?.total}
      qty={item?.priceDetails?.amount}
      price={parseFloat(item?.priceDetails?.price)}
      discount={parseFloat(item?.priceDetails?.discount)}
      number={item?.priceDetails?.amount}
      onChecked={onChecked}
      selecteds={selecteds}
      isSeller={true}
      storeName={item?.store?.name}
      key={item?.discId}
      uuid={item?.id}
      id={item?.discId}
      title={item?.orderItems[0]?.offer?.title}
      image={
        item?.orderItems[0]?.offer?.pictures?.[0]?.path
          ? {
              uri: `${Config.BASE_URL}/${item?.orderItems[0]?.offer?.pictures?.[0]?.path}`,
            }
          : EmptyImg
      }
      status={item?.status}
      date={item?.createdAt}
      fullName={item?.user?.firstName + ' ' + item?.user?.lastName}
      address={item?.deliveryAddress?.fullAddress}
      onPress={() => navigation?.navigate('OrderSellerDetail', { orderId: item?.id })}
      t={t}
    />
  )
}

export default Order
