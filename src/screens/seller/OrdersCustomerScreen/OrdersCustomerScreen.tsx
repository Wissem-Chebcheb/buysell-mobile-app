import React from 'react'
import UserOrdersCustomerPresenter from './OrdersCustomer.Presenter'
import { NavigationProps } from '@Types/global.types'
import { ActivityIndicator, View } from 'react-native'
import colors from '@config/colors'
import styles from './style'
import HeaderSection from './components/HeaderSection'
import OrdersList from './components/OrdersList'
import Order from './components/Order'
import BottomAction from './components/BottomAction'
import { ListActions } from './data/actions'
import RejectBottomSheet from './components/RejectBottomSheet'
import ActionBottomSheet from './components/ActionBottomSheet'
import AcceptOrderSheet from '../OrderScreen/components/AcceptOrderSheet'
import { NavigationProp, ParamListBase } from '@react-navigation/native'

const OrdersCustomerScreen = ({
  navigation,
  route,
}: {
  navigation: NavigationProp<ParamListBase>
  route: any
}) => {
  const {
    isLoading,
    data,
    selectAll,
    onSelectAll,
    selecteds,
    onChecked,
    itemCount,
    RejectbottomSheetRef,
    ActionbottomSheetRef,
    handleReject,
    loadingRejectOrders,
    isLoadingAction,
    actionOrders,
    onDelivery,
    setOnDelivery,
    acceptebottomSheetRef,
    createParcel,
    loadingCreateParcel,
  } = UserOrdersCustomerPresenter({
    navigation,
    route,
  })
  if (isLoading) {
    return (
      <View style={styles.sectionLoading}>
        <ActivityIndicator size={'large'} color={colors.mainColor} />
      </View>
    )
  }
  return (
    <>
      <View style={styles.container}>
        {data?.length !== 0 && (
          <HeaderSection
            itemCount={itemCount}
            onSelectAll={onSelectAll}
            selectAll={selectAll}
            status={data?.[0]?.status ?? ''}
          />
        )}
        <OrdersList
          data={data ?? []}
          renderItem={({ item }: any) => (
            <Order
              onChecked={() => onChecked(item?.id)}
              selecteds={selecteds}
              item={item}
              navigation={navigation}
            />
          )}
        />
      </View>
      <BottomAction
        action={ListActions({
          status: data?.[0]?.status ?? '',
          hadDeliveryCompany: !!data?.[0]?.deliveryCompany,
          RejectbottomSheetRef,
          ActionbottomSheetRef,
          acceptebottomSheetRef,
          actionOnDelivery: () => setOnDelivery((prev) => !prev),
        })}
        ordersSelected={selecteds?.length}
      />
      <RejectBottomSheet
        isLoading={loadingRejectOrders}
        handleReject={handleReject}
        bottomSheetRef={RejectbottomSheetRef}
        ordersSelected={selecteds?.length}
      />
      <ActionBottomSheet
        isLoading={isLoadingAction}
        actionOrders={actionOrders}
        bottomSheetRef={ActionbottomSheetRef}
        ordersSelected={selecteds?.length}
        statusOrder={data?.[0]?.status ?? ''}
        onDelivery={onDelivery}
        actionOnDelivery={() => setOnDelivery((prev) => !prev)}
      />
      <AcceptOrderSheet
        isLoading={loadingCreateParcel}
        createParcel={createParcel}
        orders={data?.filter((order) => selecteds.includes(order.id)) ?? []}
        bottomSheetRef={acceptebottomSheetRef}
      />
    </>
  )
}

export default OrdersCustomerScreen
