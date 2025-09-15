import React from 'react'
import colors from '@config/colors'
import { TopIemsProps } from '@Types/global.types'
import { FlatList, RefreshControl } from 'react-native'
import ItemFooter from '@components/ItemFooter'
import ItemSeparator from '@components/ItemSeparator'
import BottomGuest from '@components/BottomGuest/BottomGuest'

type TopItemsProps = Readonly<TopIemsProps>
function TopItems({
  data,
  isLoading,
  isFetching,
  onRefresh,
  renderItem,
  loadMore,
  navigation,
  guestSheetRef,
  snapPoints,
}: TopItemsProps) {
  return (
    <>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ gap: 10 }}
        style={{ width: '100%' }}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            colors={[colors.mainColor]}
            tintColor={colors.mainColor}
            refreshing={isLoading}
            onRefresh={onRefresh}
          />
        }
        onEndReached={loadMore}
        ItemSeparatorComponent={ItemSeparator}
        ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
      />
      <BottomGuest
        bottomSheetRef={guestSheetRef}
        navigation={navigation}
        snapPoints={snapPoints}
      />
    </>
  )
}

export default TopItems
