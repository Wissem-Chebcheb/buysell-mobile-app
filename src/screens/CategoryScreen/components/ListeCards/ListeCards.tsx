import React, { FC } from 'react'
import { FlatList, RefreshControl } from 'react-native'
import { ListeCardsProps } from './type'
import colors from '@config/colors'
import ItemSeparator from '@components/ItemSeparator/ItemSeparator'
import ItemFooter from '@components/ItemFooter'
import ItemCard from '../ItemCard'
const ListeCards: FC<ListeCardsProps> = ({
  cardType,
  data,
  isGrid,
  loggedin,
  logoutBottomSheetRef,
  navigation,
  loadMore,
  onRefresh,
  isLoading,
  isFetching,
  styles,
}) => {
  return (
    <FlatList
      key={+isGrid}
      data={data}
      horizontal={false}
      numColumns={isGrid ? 2 : 1}
      showsVerticalScrollIndicator={false}
      onEndReached={loadMore}
      columnWrapperStyle={isGrid && { gap: 10 }}
      style={{ width: '100%' }}
      refreshControl={
        <RefreshControl
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
          onRefresh={onRefresh}
          refreshing={isLoading}
        />
      }
      renderItem={({ item, index }) => (
        <ItemCard
          {...{
            cardType,
            index,
            isGrid,
            item,
            loggedin,
            logoutBottomSheetRef,
            navigation,
            styles,
          }}
        />
      )}
      ItemSeparatorComponent={() => ItemSeparator({ vertical: true })}
      ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
    />
  )
}

export default ListeCards
