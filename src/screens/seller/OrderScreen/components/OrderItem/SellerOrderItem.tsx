import React, { FC } from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import OrderItem from '@components/OrderItem'
import { OrdersProps } from '@Types/global.types'
import Config from 'react-native-config'
import { Order } from '@Types/order.types'
import EmptyImg from '@assets/png/empty.png'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { t } from 'i18next'

interface SellerOrderProps {
  item: Order
  index: number
  completedOrders?: boolean
  navigation: NavigationProp<ParamListBase>
}
const SellerOrderItem: FC<SellerOrderProps> = ({
  index,
  item,
  completedOrders,
  navigation,
}) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
    >
      <OrderItem
        isSeller={true}
        total={item?.priceDetails?.total}
        deliveryPrice={parseFloat(item?.priceDetails?.deliveryPrice)}
        key={item?.id}
        id={item?.discId}
        title={item?.orderItems[0]?.offer?.title}
        qty={item?.priceDetails?.amount}
        discount={parseFloat(item?.priceDetails?.discount)}
        price={parseFloat(item?.priceDetails?.price)}
        number={item?.priceDetails?.amount}
        image={
          item?.orderItems[0]?.offer?.pictures?.[0]?.path
            ? {
                uri: `${Config.BASE_URL}/${item?.orderItems[0]?.offer?.pictures?.[0]?.path}`,
              }
            : EmptyImg
        }
        hasNoImage={!item?.orderItems[0]?.offer?.pictures?.[0]}
        status={item?.status}
        date={item?.createdAt}
        fullName={item?.user?.firstName + ' ' + item?.user?.lastName}
        address={item?.deliveryAddress?.fullAddress}
        // onPress={() => navigation.navigate('OrderSellerDetail', { orderId: item?.id })}
        onPress={() => {
          if (completedOrders || (item?.deliveryCompanyId && item.status !== 'pending')) {
            navigation.navigate('OrderSellerDetail', {
              orderId: item?.id,
            })
            return
          }
          navigation.navigate('SellerCustomerOrders', {
            storeId: item?.storeId,
            customerId: item?.userId,
            customerName: `${item?.user?.firstName} ${item?.user?.lastName}`,
            status: item?.status,
            prioritizedCommandId: item?.id,
          })
        }}
        t={t}
        rejected={item?.rejectedOrder?.reason}
      />
    </Animated.View>
  )
}

export default SellerOrderItem
