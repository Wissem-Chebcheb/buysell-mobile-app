import { OrdersProps } from '@Types/global.types'
import { Order } from '@Types/order.types'
import React, { FC } from 'react'
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native'
import SellerOrderItem from '../OrderItem/SellerOrderItem'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { View } from 'react-native'
import colors from '@config/colors'

interface ListOrdersProps {
  data: Order[]
  navigation: NavigationProp<ParamListBase>
  completedOrders?: boolean
  isLoading: boolean
  isFetching: boolean
  refreshScreen: () => void
  loadMore: () => void
  flatListRef: React.RefObject<FlatList>
}
const ItemSeparator = () => <View style={{ height: 10 }}></View>
const ListOrders: FC<ListOrdersProps> = ({
  data,
  navigation,
  completedOrders,
  refreshScreen,
  isLoading,
  isFetching,
  loadMore,
  flatListRef,
}) => {
  const ItemFooter = () => {
    if (isLoading || isFetching) {
      return (
        <View style={{ padding: 20 }}>
          <ActivityIndicator size="small" color={colors.mainColor} />
        </View>
      )
    } else {
      return null
    }
  }
  return (
    <FlatList
      ref={flatListRef}
      data={data}
      keyExtractor={(item) => item.id}
      horizontal={false}
      showsVerticalScrollIndicator={false}
      onEndReached={loadMore}
      renderItem={({ item, index }) => (
        <SellerOrderItem key={item.id} {...{ index, item, navigation, completedOrders }} />
      )}
      contentContainerStyle={{ padding: 10 }}
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={refreshScreen}
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
        />
      }
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={ItemFooter}
    />
  )
}

export default ListOrders
