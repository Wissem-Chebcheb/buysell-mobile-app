/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, ScrollView } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import colors from '@config/colors'
import OrderItem from '@components/OrderItem'
import AppButton from '@components/basic/buttons/app_button'
import VerticalStepIndicator from './VerticalStepIndicator'
import EmptyImg from '@assets/png/empty.png'
import Config from 'react-native-config'
import { ActivityIndicator } from 'react-native-paper'
import CancelBottomSheet from './components/CancelBottomSheet'
import useOrderDetailScreenPresenter from './OrderDetailScreen.presenter'
import styles from './style'
import Body from '@components/Text/Body'
import { OrderDeliveyType } from '@Types/order.types'
import EmptyOrderCard from '@components/EmptyOrderCard'

const OrderDetailScreen: React.FC<{
  navigation: NavigationProp<ParamListBase>
  route: any
}> = ({ navigation, route }: { route: any; navigation: NavigationProp<ParamListBase> }) => {
  const {
    orderId,
    steps,
    rejectOrderIsLoading,
    rejectOrderMutation,
    data,
    isSeller,
    snapPoints,
    step,
    isLoading,
    cancelBottomSheetRef,
    filteredButtons,
    printSlip,
    t,
    loadingSlip,
    orderDeliveryMode,
  } = useOrderDetailScreenPresenter({ route, navigation })
  // const [data, setData] = useState<Order>(orders)
  if (isLoading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )

  if (!data && !isLoading) {
    return <EmptyOrderCard />
  }
  return (
    <View style={styles.detailContainer}>
      <ScrollView>
        <OrderItem
          total={data?.priceDetails?.total}
          deliveryPrice={data?.priceDetails?.deliveryPrice}
          qty={data?.priceDetails?.amount}
          discount={parseFloat(data?.priceDetails?.discount)}
          address={data?.deliveryAddress?.fullAddress ?? ''}
          price={parseFloat(data?.priceDetails?.price)}
          deliveryAddress={
            data?.deliveryAddress ?? {
              ...data?.user?.address,
              phoneNumber: data?.user?.phoneNumber,
            }
          }
          province={data?.deliveryAddress?.wilaya?.name ?? data?.user?.address?.wilaya?.name}
          city={data?.deliveryAddress?.commune?.name ?? data?.user?.address?.commune?.name}
          id={data?.discId}
          title={data?.orderItems[0]?.offer?.title}
          number={data?.orderItems[0]?.amount}
          user={data?.user}
          storeName={data?.store?.name}
          deliveryCompany={data?.deliveryCompany}
          storePicture={
            data?.store?.profilePath
              ? {
                  uri: `${Config.BASE_URL}/${data?.store?.profilePath}`,
                }
              : EmptyImg
          }
          image={
            data?.orderItems[0]?.offer?.pictures?.[0]?.path
              ? {
                  uri: `${Config.BASE_URL}/${data?.orderItems[0]?.offer?.pictures?.[0]?.path}`,
                }
              : EmptyImg
          }
          isSeller={true}
          status={data?.status}
          date={data?.createdAt}
          full={true}
          onPress={() => navigation.navigate('OrderDetail')}
          t={t}
          rejected={data?.rejectedOrder?.reason}
        />

        <View style={styles.statusContainer}>
          <Body.B16
            text={t('order.order_status')}
            fontWeight={'Bold'}
            color={colors.goodBlack}
          />

          <View style={styles.trackingContainer}>
            <VerticalStepIndicator
              steps={steps}
              currentStep={step}
              totalSteps={steps.length}
              status={data?.status}
              hasDeliveryCompany={orderDeliveryMode === OrderDeliveyType.COMPANY}
              printSlip={printSlip}
              loadingSlip={loadingSlip}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonsContainer}>
        {(data?.status === 'pending' || !data?.deliveryCompanyId) &&
          filteredButtons.map((button, index) => (
            <AppButton
              key={index}
              text={button.text}
              onPress={button.onPress}
              loading={button.loading}
              backgroundColor={button.cancel ? colors.white : colors.secondary}
              style={button.cancel ? styles.cancelButton : styles.connectButton}
              textStyle={button.cancel ? styles.cancelButtonText : styles.connectButtonText}
            />
          ))}
      </View>
      <CancelBottomSheet
        bottomSheetRef={cancelBottomSheetRef}
        snapPoints={snapPoints}
        navigation={navigation}
        rejectOrderMutation={rejectOrderMutation}
        rejectOrderIsLoading={rejectOrderIsLoading}
        sellerId={isSeller?.stores[0].id}
        id={orderId}
      />
    </View>
  )
}

export default OrderDetailScreen
