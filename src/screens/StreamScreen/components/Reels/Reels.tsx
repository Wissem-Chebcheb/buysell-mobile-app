import React, { MutableRefObject, RefObject, useCallback } from 'react'
import ReelItem from '../ReelItem'
import { ReelProps } from '@Types/global.types'
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
} from 'react-native'
import colors from '@config/colors'
import { StreamScreenNavigationProp } from '@screens/StreamScreen/StreamScreen'
import { UserRes } from '@Types/auth.types'
import BottomSheet from '@gorhom/bottom-sheet'
import { View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import ItemFooter from '@components/ItemFooter'
interface ReelsProps {
  data: ReelProps[]
  currentIndex: number
  isLoading: boolean
  loggedin: boolean
  refresh: () => void
  openModalComment: () => void
  handleChangeIndexValue: ({ index }: { index: number }) => void
  navigation: StreamScreenNavigationProp['navigation']
  userData: UserRes['user']
  countComments: number
  bottomSheetGuest: RefObject<BottomSheet>
  loadMore: () => void
  handleScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  viewHeight: MutableRefObject<number>
  loadingMore: boolean
}
const Reels = ({
  data,
  handleChangeIndexValue,
  currentIndex,
  isLoading,
  refresh,
  navigation,
  loggedin,
  userData,
  countComments,
  openModalComment,
  bottomSheetGuest,
  loadMore,
  handleScroll,
  viewHeight,
  loadingMore,
}: ReelsProps) => {
  // const renderItem = useCallback(
  //   ({ item, index }) => (

  //   ),
  //   [currentIndex]
  // )
  const [mute, setMute] = React.useState(false)

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = navigation.addListener('blur', () => {
        setMute(true)
      })
      return unsubscribe
    }, [navigation])
  )
  return (
    <FlatList
      key="reels"
      horizontal={false}
      showsVerticalScrollIndicator={false}
      // onChangeIndex={handleChangeIndexValue}
      data={data}
      keyExtractor={(item: ReelProps) => item.videoId}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      pagingEnabled
      getItemLayout={(_, index) => ({
        length: viewHeight.current,
        offset: viewHeight.current * index,
        index,
      })}
      onLayout={(e) => {
        if (!viewHeight.current) {
          viewHeight.current = e.nativeEvent.layout.height
        }
      }}
      ListFooterComponent={() => <ItemFooter isFetching={false} isLoading={loadingMore} />}
      renderItem={({ item, index }: { item: ReelProps; index: number }) => (
        <View key={item.videoId}>
          <ReelItem
            viewHeight={viewHeight.current}
            bottomSheetGuest={bottomSheetGuest}
            countComments={countComments}
            openModalComment={openModalComment}
            userData={userData}
            loggedin={loggedin}
            navigation={navigation}
            key={item.videoId}
            index={index}
            currentIndex={currentIndex}
            {...item}
            setMute={setMute}
            mute={mute}
          />
        </View>
      )}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      refreshControl={
        <RefreshControl
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
          refreshing={isLoading}
          onRefresh={refresh}
        />
      }
    />
  )
}

export default Reels
