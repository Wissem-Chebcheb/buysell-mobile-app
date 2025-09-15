/* eslint-disable @typescript-eslint/no-explicit-any */
import { View } from 'react-native'
import colors from '@config/colors'
import { ActivityIndicator } from 'react-native-paper'
import useOrderScreenPresenter from './OrderScreen.presenter'
import EmptyOrders from '@screens/OrderScreen/components/EmptyOrders'
import FilterBottom from './FilterBottom'
import ListOrders from './components/ListOrders'
import ContainerOrders from './components/ContainerOrders'
import ListTrackings from './components/ListTrackings'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { SellerStackParamList } from '@Types/global.types'
import SortBottomSheet from './SortBottomSheet'

interface OrderScreenProps {
  navigation: NativeStackScreenProps<SellerStackParamList, 'Orders'>['navigation']
}
const OrderScreen: React.FC<OrderScreenProps> = ({ navigation }) => {
  const {
    activeTab,
    setActiveTab,
    completedOrders,
    isLoading,
    orders,
    items,
    typeDropdownRef,
    t,
    filterSnapPoints,
    bottomSheetRef,
    handleChange,
    customerSelected,
    customersData,
    handleReset,
    wilayaSelected,
    wilayasData,
    isFetching,
    refreshScreen,
    loadMore,
    parcels,
    loadMoreParcels,
    refreshScreenParcels,
    fetchingParcels,
    loadingParcels,
    fetchingCompleted,
    loadingCompleted,
    loadMoreCompleted,
    flatListRef,
    statusSelected,
    toggleStatus,
    listStatus,
    orderIsSelected,
    handleFilter,
    handleSort,
    sortOrders,
    sortBottomSheetRef,
    orderBy,
  } = useOrderScreenPresenter({ navigation })
  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  return (
    <>
      <ContainerOrders
        {...{
          activeTab,
          bottomSheetRef,
          sortBottomSheetRef,
          completedOrders,
          items,
          navigation,
          orders,
          setActiveTab,
          typeDropdownRef,
          parcelsExist: parcels?.length > 0,
        }}
      >
        {activeTab === 1 &&
          (orders?.length === 0 ? (
            <EmptyOrders />
          ) : (
            <ListOrders
              isFetching={isFetching}
              isLoading={isLoading}
              loadMore={loadMore}
              refreshScreen={refreshScreen}
              data={orders}
              navigation={navigation}
              flatListRef={flatListRef}
            />
          ))}
        {activeTab === 2 &&
          (completedOrders?.length === 0 ? (
            <EmptyOrders />
          ) : (
            <ListOrders
              flatListRef={flatListRef}
              isFetching={fetchingCompleted}
              isLoading={loadingCompleted}
              loadMore={loadMoreCompleted}
              refreshScreen={refreshScreen}
              completedOrders={true}
              data={completedOrders}
              navigation={navigation}
            />
          ))}
        {activeTab === 3 &&
          (parcels?.length === 0 ? (
            <EmptyOrders />
          ) : (
            <ListTrackings
              data={parcels}
              isFetching={fetchingParcels}
              isLoading={loadingParcels}
              loadMore={loadMoreParcels}
              onRefresh={refreshScreenParcels}
              flatListRef={flatListRef}
              navigation={navigation}
            />
          ))}
      </ContainerOrders>
      <FilterBottom
        bottomSheetRef={bottomSheetRef}
        snapPoints={filterSnapPoints}
        handleChange={handleChange}
        customersData={customersData?.customers}
        wilayaData={wilayasData}
        wilayaSelected={wilayaSelected}
        customerSelected={customerSelected}
        handleReset={handleReset}
        statusSelected={statusSelected}
        toggleStatus={toggleStatus}
        activeTab={activeTab}
        listStatus={listStatus}
        isSelected={orderIsSelected}
        handleFilter={handleFilter}
      />
      <SortBottomSheet
        bottomSheetRef={sortBottomSheetRef}
        options={sortOrders}
        handleSort={handleSort}
        snapPoints={['35%']}
        onSort={(text) => {
          handleSort(text)
          sortBottomSheetRef?.current?.close()
        }}
        checked={orderBy}
      />
    </>
  )
}

export default OrderScreen
