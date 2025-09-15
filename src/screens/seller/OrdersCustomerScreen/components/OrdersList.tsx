import { OrdersProps } from '@Types/global.types'
import { Order } from '@Types/order.types'
import React from 'react'
import { FlatList, View } from 'react-native'

interface OrdersListProps {
  data: OrdersProps[]
  renderItem: any
}
const SeparatorItem = () => <View style={{ height: 10 }}></View>
const OrdersList: React.FC<OrdersListProps> = ({ data, renderItem }) => {
  return (
    <FlatList
      horizontal={false}
      data={data}
      ItemSeparatorComponent={SeparatorItem}
      renderItem={renderItem}
      keyExtractor={(item) => item?.id}
    />
  )
}

export default OrdersList
