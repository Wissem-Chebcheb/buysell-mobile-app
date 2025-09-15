/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { View } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { ActivityIndicator } from 'react-native-paper'

import colors from '@config/colors'
import styles from './style'
import useOrderScreenPresenter from './OrderScreen.presenter'
import EmptyOrders from './components/EmptyOrders'
import TabSwitcher from '@components/TabSwitcher'
import SearchHeader from './components/SearchHeader'
import AuthCard from '@components/AuthCard/AuthCard'
import ListeOrders from './components/ListeOrders'

const OrderScreen: React.FC<{
  navigation: NavigationProp<ParamListBase>
}> = ({ navigation }) => {
  const {
    activeTab,
    setActiveTab,
    completedOrders,
    isLoading,
    orders,
    items,
    searchText,
    loggedin,
    onChangeSearch,
    isFetching,
    loadMore,
    refreshOrders,
    loadMoreCompleted,
    fetchingCompleted,
    loadingCompleted,
  } = useOrderScreenPresenter()

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.backgroundColor }}>
      <TabSwitcher
        items={items}
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        firstData={orders}
        secondData={completedOrders}
        ordersCustomer={true}
      />
      <View style={[{ marginHorizontal: 15, marginTop: 20 }]}>
        <SearchHeader handleChange={onChangeSearch} searchText={searchText} />
      </View>
      <View style={styles.container}>
        {activeTab === 1 && orders.length === 0 && <EmptyOrders />}
        {activeTab === 1 && orders.length > 0 && (
          <ListeOrders
            data={orders}
            isFetching={isFetching}
            isLoading={isLoading}
            loadMore={loadMore}
            navigation={navigation}
            onRefresh={refreshOrders}
          />
        )}
        {activeTab === 2 && completedOrders.length === 0 && <EmptyOrders />}
        {activeTab === 2 && completedOrders.length > 0 && (
          <ListeOrders
            data={completedOrders}
            isFetching={fetchingCompleted}
            isLoading={loadingCompleted}
            loadMore={loadMoreCompleted}
            navigation={navigation}
            onRefresh={refreshOrders}
          />
        )}
      </View>
    </View>
  )
}

export default OrderScreen
