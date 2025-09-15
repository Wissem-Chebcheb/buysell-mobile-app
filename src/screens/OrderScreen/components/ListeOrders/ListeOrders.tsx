import ItemFooter from '@components/ItemFooter'
import ItemSeparator from '@components/ItemSeparator'
import React, { FC } from 'react'
import { FlatList, RefreshControl } from 'react-native'
import { Order } from '@Types/order.types'
import ItemOrder from '../ItemOrder'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import colors from '@config/colors'

interface ListeOrdersProps {
  data: Order[]
  isFetching: boolean
  isLoading: boolean
  navigation: NavigationProp<ParamListBase>
  onRefresh: () => void
  loadMore: () => void
}

const ListeOrders: FC<ListeOrdersProps> = ({
  data,
  isFetching,
  isLoading,
  navigation,
  onRefresh,
  loadMore,
}) => {
  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => (
        <ItemOrder key={item?.id} {...{ index, item, navigation }} />
      )}
      refreshControl={
        <RefreshControl
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
          refreshing={isLoading}
          onRefresh={onRefresh}
        />
      }
      onEndReached={loadMore}
      keyExtractor={(item) => item.id}
      horizontal={false}
      contentContainerStyle={{ padding: 10 }}
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
      showsVerticalScrollIndicator={false}
    />
  )
}

export default ListeOrders
