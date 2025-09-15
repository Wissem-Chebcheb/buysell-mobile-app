/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { ArrowUpDown, Filter } from 'lucide-react-native'
import { timeAgo } from '@utils/format'
import colors from '@config/colors'
import ActionCard from '../DashboardScreen/components/ActionCard'
import { useTaskScreenPresenter } from './TaskScreen.presenter'
import Body from '@components/Text/Body'
import ItemFooter from '@components/ItemFooter'
import ActionTouchable from '@components/ActionTouchable'
import CustomModal from '@components/CustomModal'
import FilterTask from './components/FilterTask'
import SortTask from './components/SortTask'
import styles from './style'
import { t } from 'i18next'

const TaskScreen = ({ navigation }: { navigation: any }) => {
  const {
    tasks,
    isLoading,
    isFetching,
    page,
    filterBottomSheetRef,
    sortBottomSheetRef,
    filter,
    handleSort,
    handleFilter,
    tasksRefetch,
    loadMore,
  } = useTaskScreenPresenter()

  if ((isLoading || isFetching) && page === 1)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerSection}>
        <View></View>
        <View style={styles.filterView}>
          <ActionTouchable
            title={t('seller_offers.sort')}
            icon={<ArrowUpDown size={16} color={colors.purpleColor} />}
            onPress={() => sortBottomSheetRef.current?.snapToIndex(0)}
          />
          <ActionTouchable
            title={t('seller_offers.filter')}
            icon={<Filter size={16} color={colors.purpleColor} />}
            onPress={() => filterBottomSheetRef.current?.snapToIndex(0)}
          />
        </View>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        style={{ width: '100%' }}
        contentContainerStyle={tasks?.length === 0 && { flex: 1 }}
        renderItem={({ item }) => (
          <Animated.View
            entering={FadeInDown.delay(250).duration(600).springify().damping(12)}
          >
            <ActionCard
              offerTitle={item?.offerTitle}
              time={timeAgo(item?.lastModified)}
              type={item?.taskStatus}
              orderId={item?.orderId}
              navigation={navigation}
            />
          </Animated.View>
        )}
        refreshControl={
          <RefreshControl
            colors={[colors.mainColor]}
            tintColor={colors.mainColor}
            refreshing={isLoading}
            onRefresh={tasksRefetch}
          />
        }
        onEndReached={loadMore}
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        ListHeaderComponent={() => <View style={{ height: 2 }} />}
        ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyList}>
              <Body.B16 text={t('task.empty_task')} fontWeight={'Medium'} />
            </View>
          </View>
        }
      />
      <CustomModal
        title={t('seller_offers.filter')}
        bottomSheetRef={filterBottomSheetRef}
        snapPoints={['50%']}
      >
        <FilterTask
          onClose={() => filterBottomSheetRef.current?.close()}
          onFilter={handleFilter}
          filter={filter}
        />
      </CustomModal>
      <CustomModal
        title={t('seller_offers.sort')}
        bottomSheetRef={sortBottomSheetRef}
        snapPoints={['45%']}
      >
        <SortTask
          onClose={() => sortBottomSheetRef.current?.close()}
          onSort={handleSort}
          filter={filter}
        />
      </CustomModal>
    </View>
  )
}

export default TaskScreen
