import Body from '@components/Text/Body'
import colors from '@config/colors'
import { Tracking } from '@Types/order.types'
import { hp } from '@utils/constants'
import { Check, Circle, Truck, X } from 'lucide-react-native'
import React, { FC } from 'react'
import { Image, Pressable, View } from 'react-native'
import Svg, { Line } from 'react-native-svg'
import i18n from '@i18n/i18n.config'
import i18next, { t } from 'i18next'
import itemStyle from '@components/OrderItem/style'
import styles from './style'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { SellerStackParamList } from '@Types/global.types'

const StepItems = ({ currentStatus, status }: { currentStatus: string; status: string[] }) => {
  // received(au bureau), send
  const COLOR_DELIVERY = status.includes(currentStatus) ? '#009999' : '#949695'
  const ItemCheck = () => (
    <View
      style={[
        styles.currentStepIndicator,
        { borderColor: '#009999', backgroundColor: '#009999' },
      ]}
    >
      <Check color={'white'} size={15} />
    </View>
  )
  return (
    <View style={styles.stepContainer}>
      <View style={styles.stepContainer}>
        <ItemCheck />
        <Svg height="50" width="2">
          <Line x1="1" y1="5" x2="1" y2="45" stroke="#009999" strokeWidth="2" />
        </Svg>
        {currentStatus === 'canceled' || currentStatus === 'rejected' ? (
          <View
            style={[
              styles.currentStepIndicator,
              { borderColor: colors.cold_red, backgroundColor: colors.cold_red },
            ]}
          >
            <X color={'white'} size={15} />
          </View>
        ) : (
          <Truck
            size={hp(3)}
            color={[...status, 'send'].includes(currentStatus) ? '#009999' : '#949695'}
          />
        )}

        <Svg height="50" width="2">
          <Line x1="1" y1="0" x2="1" y2="45" stroke={COLOR_DELIVERY} strokeWidth="2" />
        </Svg>
        {currentStatus === 'delivered' ? (
          <ItemCheck />
        ) : (
          <Circle size={hp(3)} color="#949695" />
        )}
      </View>
    </View>
  )
}
const InfoSection = ({
  deliveryCompany,
  fullAddress,
  currentStatus,
}: {
  deliveryCompany: Tracking['deliveryCompany']
  fullAddress: string
  currentStatus: string
}) => {
  let status = ''
  if (['send', 'received'].includes(currentStatus)) {
    status = `Au bureau du ${deliveryCompany?.designation}`
  } else if (currentStatus === 'accepted' || currentStatus === 'send') {
    status = `En route vers ${deliveryCompany?.designation}`
  } else if (currentStatus === 'delivered') {
    status = 'Livrée'
  }
  return (
    <View>
      <View style={[styles.detailRow, { marginTop: 10 }]}>
        <View style={styles.separator} />
        <Body.B12 text={t('seller_orders.Adresse')} color={colors.goodBlack} />
        <Body.B12 text={fullAddress} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
      </View>
      <View style={[styles.detailRow, { marginTop: 10 }]}>
        <View style={styles.separator} />
        <Body.B12 text={t('common.statut')} color={colors.goodBlack} />
        <Body.B12 text={status} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
      </View>
    </View>
  )
}
interface ItemProps extends Tracking {
  index: number
  navigation: NativeStackScreenProps<SellerStackParamList, 'Orders'>['navigation']
}
const ItemTracking: FC<ItemProps> = ({
  trackingId,
  deliveryCompany,
  deliveryParcelOrders,
  deliveryPrice,
  deliveryType,
  index,
  navigation,
}) => {
  const order = deliveryParcelOrders?.[0]?.order
  const headerTitle = `${order?.user?.firstName} ${order.user?.lastName} ${deliveryParcelOrders.length > 1 ? `(${deliveryParcelOrders.length})` : ''}  `
  const fullAddress =
    i18n.language === 'ar'
      ? `${order.deliveryAddress?.commune?.nameAr} ${order.deliveryAddress?.wilaya?.nameAr}`
      : `${order.deliveryAddress?.commune?.name} ${order.deliveryAddress?.wilaya?.name}`

  const styleProduct = itemStyle('white', i18next.language)
  const img = order.orderItems[0].offer.pictures[0]?.path
  const URL_PRODUCT = img
    ? {
        uri: `${Config.BASE_URL}/${img}`,
      }
    : EmptyImg
  const NAME_PRODUCT = order.orderItems[0].offer?.title
  const Qty = order.orderItems[0].amount
  const price = order.orderItems[0].price
  const discount = order.orderItems[0].discount
  // pending, accepted, received(au bureau), send, delivered, canceled, rejected
  const subTotal = (parseFloat(price) - parseFloat(discount ?? '0')) * Qty
  const amount = parseFloat(subTotal) + (parseFloat(deliveryPrice) ?? 0)
  const STATUS_VALIDATED = ['received', 'delivered']

  return (
    <Animated.View
      style={styles.trackingSection}
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
    >
      <View style={styles.headerStyle}>
        <Body.B16 fontWeight="Bold" text={headerTitle} />
        <Body.B14 text={`${trackingId}`} />
      </View>
      <View>
        <View style={styles.trackingContent}>
          <StepItems status={STATUS_VALIDATED} currentStatus={order.status} />
          <Pressable
            style={styles.parcelContent}
            onPress={() => {
              navigation.navigate('OrderSellerDetail', {
                orderId: order.id,
              })
            }}
          >
            <View style={styles.productContent}>
              <Image source={URL_PRODUCT} style={styleProduct.img} />
              <View style={{ flexDirection: 'column', gap: 10 }}>
                <Body.B14
                  color={colors.goodBlack}
                  fontWeight={'Bold'}
                  text={NAME_PRODUCT}
                  numberOfLines={1}
                />
                <Body.B14
                  color={colors.goodBlack}
                  text={`${amount} ${t('common.DA')}`}
                  numberOfLines={1}
                />
                <Body.B12
                  color={colors.disabled}
                  fontWeight={'Regular'}
                  text={`${Qty} ${Qty && Qty > 1 ? t('common.items') : t('common.item')}`}
                />
              </View>
            </View>
            <InfoSection {...{ fullAddress, deliveryCompany, currentStatus: order.status }} />
          </Pressable>
        </View>
      </View>
    </Animated.View>
  )
}

export default ItemTracking
