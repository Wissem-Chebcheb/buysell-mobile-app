import ItemFooter from '@components/ItemFooter'
import React, { FC } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { Tracking } from '@Types/order.types'
import colors from '@config/colors'
import ItemTracking from '../ItemTracking'
import { hp } from '@utils/constants'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { SellerStackParamList } from '@Types/global.types'

interface ListeTrackingProps {
  data: Tracking[]
  isFetching: boolean
  isLoading: boolean
  onRefresh: () => void
  loadMore: () => void
  flatListRef: React.RefObject<FlatList>
  navigation: NativeStackScreenProps<SellerStackParamList>['navigation']
}

const ListTrackings: FC<ListeTrackingProps> = ({
  data,
  isFetching,
  isLoading,
  onRefresh,
  loadMore,
  flatListRef,
  navigation,
}) => {
  return (
    <FlatList
      ref={flatListRef}
      data={data}
      renderItem={({ item, index }) => <ItemTracking {...{ index, navigation, ...item }} />}
      refreshControl={
        <RefreshControl
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
          refreshing={isLoading}
          onRefresh={onRefresh}
        />
      }
      contentContainerStyle={{ paddingBottom: hp(10) }}
      onEndReached={loadMore}
      keyExtractor={(item) => item.trackingId}
      horizontal={false}
      ItemSeparatorComponent={() => <View style={{ height: hp(6), width: 20 }}></View>}
      ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
      showsVerticalScrollIndicator={false}
    />
  )
}

export default ListTrackings
