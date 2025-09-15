import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import OrderItem from '@components/OrderItem'
import { t } from 'i18next'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { Order } from '@Types/order.types'
const ItemOrder = ({
  item,
  index,
  navigation,
}: {
  item: Order
  index: number
  navigation: NavigationProp<ParamListBase>
}) => {
  const qty = item?.priceDetails?.amount
  const discount = item?.priceDetails?.discount
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)
        .duration(700)
        .springify()
        .damping(12)}
    >
      <OrderItem
        key={item?.id}
        id={item?.discId}
        storeName={item?.store?.name}
        title={item?.orderItems[0]?.offer?.title}
        qty={qty}
        discount={parseFloat(discount)}
        deliveryPrice={parseFloat(item?.priceDetails.deliveryPrice)}
        price={parseFloat(item?.priceDetails.price)}
        sellerType={item?.store?.type}
        total={item?.priceDetails.total}
        image={
          item?.orderItems[0]?.offer?.pictures?.[0]?.path
            ? {
                uri: `${Config.BASE_URL}/${item?.orderItems[0]?.offer?.pictures?.[0]?.path}`,
              }
            : EmptyImg
        }
        isStoreVerified={item?.store?.isStoreVerified}
        number={item?.orderItems[0]?.amount}
        status={item?.status}
        date={item?.createdAt}
        onPress={() => navigation.navigate('OrderDetail', { orderId: item?.id })}
        t={t}
        fullName={`${item?.user?.firstName} ${item?.user?.lastName}`}
      />
    </Animated.View>
  )
}

export default ItemOrder
