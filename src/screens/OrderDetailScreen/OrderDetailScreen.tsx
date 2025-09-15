/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from './style'
import colors from '@config/colors'
import { OrderDeliveyType } from '@Types/order.types'
import Body from '@components/Text/Body'
import OrderItem from '@components/OrderItem'
import { View, ScrollView, TouchableOpacity } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import AppButton from '@components/basic/buttons/app_button'
import VerticalStepIndicator from './VerticalStepIndicator'
import DoneBottomSheet from './components/DoneBottomSheet'
import CancelBottomSheet from './components/CancelBottomSheet'
import ReviewBottomSheet from './components/ReviewBottomSheet'
import ConfirmBottomSheet from './components/ConfirmBottomSheet'
import SuccessBottomSheet from './components/SuccessBottomSheet'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import useOrderDetailScreenPresenter from './OrderDetailScreen.presenter'
import { MessageSquareText } from 'lucide-react-native'
import { useLayoutEffect } from 'react'
import EmptyOrderCard from '@components/EmptyOrderCard'
import { exit } from '@utils/general'
interface OrderDetailScreenProps {
  navigation: NavigationProp<ParamListBase>
  route: any
}
const OrderDetailScreen: React.FC<OrderDetailScreenProps> = ({ navigation, route }) => {
  const {
    data,
    isLoading,
    reviewBottomSheetRef,
    cancelBottomSheetRef,
    confirmBottomSheetRef,
    doneBottomSheetRef,
    completeOrderIsLoading,
    step,
    steps,
    reviewSnapPoints,
    cancelOrderIsLoading,
    cancelUserOrderMutation,
    snapPoints,
    successBottomSheetRef,
    doneSnapPoints,
    orderId,
    orderDeliveryType,
    totalSteps,
    completeUserOrderMutation,
    storePicture,
    productPicture,
    t,
    reviewUserOrderMutation,
    reviewOrderIsLoading,
    navigateToDiscussion,
  } = useOrderDetailScreenPresenter({ route, navigation })
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={navigateToDiscussion} style={{ marginRight: 15 }}>
          <MessageSquareText color={colors.mainColor} />
        </TouchableOpacity>
      ),
    })
  }, [navigation, navigateToDiscussion])
  if (isLoading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )

  const ActionButton = () => {
    let actionButton
    if (data?.status === 'completed') {
      actionButton = (
        <AppButton
          text={t('order.rate_seller')}
          onPress={() => reviewBottomSheetRef?.current?.snapToIndex(0)}
          backgroundColor={colors.secondary}
          style={styles.connectButton}
          textStyle={styles.connectButtonText}
        />
      )
    } else if (data?.status === 'canceled' || data?.status === 'rejected') {
      actionButton = (
        <AppButton
          text={t('order.back_order')}
          onPress={() => exit(navigation)}
          backgroundColor={colors.secondary}
          style={styles.connectButton}
          textStyle={styles.connectButtonText}
        />
      )
    } else if (data?.status === 'reviewed') {
      actionButton = <></>
    } else if (
      data?.status === 'delivered' ||
      orderDeliveryType !== OrderDeliveyType.COMPANY
    ) {
      actionButton = (
        <AppButton
          text={
            orderDeliveryType === OrderDeliveyType.NONE
              ? t('seller_orders.confirm_received')
              : t('order.confirm_delivery')
          }
          onPress={() => confirmBottomSheetRef?.current?.snapToIndex(0)}
          backgroundColor={colors.secondary}
          style={styles.connectButton}
          textStyle={styles.connectButtonText}
        />
      )
    }

    return actionButton
  }
  if (!data && !isLoading) {
    return <EmptyOrderCard />
  }
  return (
    <View style={styles.mainContainer}>
      <OrderItem
        id={data?.discId}
        total={data?.priceDetails?.total}
        deliveryPrice={parseFloat(data?.priceDetails?.deliveryPrice)}
        price={parseFloat(data?.priceDetails?.price)}
        discount={parseFloat(data?.priceDetails?.discount)}
        number={data?.priceDetails?.amount}
        title={data?.orderItems[0]?.offer?.title}
        storeName={data?.store?.name}
        storePicture={storePicture}
        deliveryCompany={{
          id: data?.deliveryCompanyId ?? '',
          designation: data?.deliveryCompanyName ?? '',
        }}
        isStoreVerified={data?.isStoreVerified}
        qty={data?.priceDetails?.amount}
        rejected={data?.rejectedOrder?.reason}
        image={productPicture}
        status={data?.status}
        date={data?.updatedAt}
        hasNoImage={!data?.orderItems[0]?.offer?.pictures[0]}
        full={true}
        onPress={() => navigation.navigate('OrderDetail')}
        t={t}
      />
      <ScrollView>
        <View style={styles.statusContainer}>
          <Body.B16
            text={t('order.order_status')}
            fontWeight={'Bold'}
            color={colors.goodBlack}
          />
          <View style={styles.stepsContainer}>
            <VerticalStepIndicator
              steps={steps}
              currentStep={step}
              totalSteps={totalSteps}
              status={data?.status}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        {step === 0 && data?.status !== 'rejected' && (
          <AppButton
            text={t('order.cancel_order')}
            onPress={() => cancelBottomSheetRef?.current?.snapToIndex(0)}
            backgroundColor={colors.secondary}
            style={styles.cancelButton}
            textStyle={styles.cancelButtonText}
          />
        )}
        <ActionButton />
      </View>
      <CancelBottomSheet
        bottomSheetRef={cancelBottomSheetRef}
        snapPoints={snapPoints}
        navigation={navigation}
        cancelOrderIsLoading={cancelOrderIsLoading}
        cancelUserOrderMutation={cancelUserOrderMutation}
        id={orderId}
      />
      <ConfirmBottomSheet
        bottomSheetRef={confirmBottomSheetRef}
        doneBottomSheetRef={doneBottomSheetRef}
        snapPoints={snapPoints}
        navigation={navigation}
        completeOrderIsLoading={completeOrderIsLoading}
        completeUserOrderMutation={completeUserOrderMutation}
        orderDeliveryType={orderDeliveryType}
        id={orderId}
      />
      <DoneBottomSheet
        reviewBottomSheetRef={reviewBottomSheetRef}
        bottomSheetRef={doneBottomSheetRef}
        snapPoints={doneSnapPoints}
        navigation={navigation}
      />
      <SuccessBottomSheet
        bottomSheetRef={successBottomSheetRef}
        snapPoints={doneSnapPoints}
        navigation={navigation}
      />
      <ReviewBottomSheet
        successBottomSheetRef={successBottomSheetRef}
        title={data?.orderItems[0].offer?.title}
        quantity={data?.orderItems[0]?.amount}
        sellerId={data?.storeId}
        productId={data?.orderItems[0]?.offer.id}
        location={
          data?.store?.address?.wilaya?.name + ', ' + data?.store?.address?.commune?.name
        }
        productImage={productPicture}
        storeImage={storePicture}
        bottomSheetRef={reviewBottomSheetRef}
        snapPoints={reviewSnapPoints}
        storeName={data?.store?.name}
        orderId={orderId}
        reviewUserOrderMutation={reviewUserOrderMutation}
        reviewOrderIsLoading={reviewOrderIsLoading}
      />
    </View>
  )
}

export default OrderDetailScreen
