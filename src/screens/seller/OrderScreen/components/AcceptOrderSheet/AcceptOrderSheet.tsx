import itemStyle from '@components/OrderItem/style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import BottomSheet, { TouchableOpacity } from '@gorhom/bottom-sheet'
import { CreateParcelDto, Order } from '@Types/order.types'
import renderBackdrop from '@utils/bottomSheet'
import i18next, { t } from 'i18next'
import { MapPin, Phone, Printer } from 'lucide-react-native'
import React, { FC, RefObject } from 'react'
import { Image, Text, View } from 'react-native'
import Config from 'react-native-config'
import { ScrollView } from 'react-native-gesture-handler'
import EmptyImg from '@assets/png/empty.png'
import { calculReductionPart } from '@utils/format'
import { hp } from '@utils/constants'
import AppButton from '@components/basic/buttons/app_button'
import PrimaryButton from '@components/basic/buttons/primary_button'
import CustomBottomSheet from '@components/CustomBottomSheet'

interface Props {
  bottomSheetRef: RefObject<BottomSheet>
  orders: Order[]
  createParcel: (data: Order[]) => Promise<void>
  isLoading: boolean
}

const OrderItem = ({ order }: { order: Order }) => {
  const styles = itemStyle('white', i18next.language)
  const image = order?.orderItems[0]?.offer?.pictures[0]?.path
    ? {
        uri: `${Config.BASE_URL}/${order?.orderItems[0]?.offer?.pictures[0]?.path}`,
      }
    : EmptyImg

  const qty = order?.orderItems[0]?.amount
  const price = order?.orderItems[0]?.price

  const discount = order?.orderItems[0]?.discount ?? '0'
  const Price = discount != '0.00' ? parseFloat(discount) : price
  return (
    <View style={{ flexDirection: 'column', gap: 10, marginBottom: 15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <MapPin size={20} color={colors.gray} />
        <Body.B14 text={order.deliveryAddress?.fullAddress} color={colors.goodBlack} />
      </View>
      <View
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Phone size={20} color={colors.gray} />
          <Body.B14 text={order.deliveryAddress?.phoneNumber} color={colors.goodBlack} />
        </View>
        {/* <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Body.B12 text={'bordereau'} fontWeight="Bold" color={colors.purpleColor} />
          <Printer color={colors.purpleColor} />
        </TouchableOpacity> */}
      </View>
      <View
        style={[
          styles.content,
          { borderWidth: 1.5, borderColor: colors.tagBorders, padding: 15 },
        ]}
      >
        <View>
          <Image source={image} style={styles.img} />
        </View>
        <View style={styles.contentContainer}>
          <Body.B12
            color={colors.goodBlack}
            fontWeight={'Bold'}
            text={order?.orderItems[0]?.offer?.title}
            numberOfLines={1}
          />
          <Body.B12
            color={colors.disabled}
            fontWeight={'Regular'}
            text={`${Price} ${t('common.DA')}`}
          />
          <Body.B12
            color={colors.disabled}
            fontWeight={'Regular'}
            text={`${qty} ${qty && qty > 1 ? t('common.items') : t('common.item')}`}
          />
        </View>
      </View>
    </View>
  )
}
const AcceptOrderSheet: FC<Props> = ({ bottomSheetRef, orders, isLoading, createParcel }) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      style={{ padding: 15 }}
      snapPoints={['85%']}
    >
      <View style={{ flexDirection: 'column', gap: hp(2), marginBottom: hp(3) }}>
        <Body.B20 textAlign="center" text={'Accepter cette commande !'} fontWeight="Bold" />
        <Body.B14
          color={colors.goodBlack}
          text={'Êtes-vous vraiment sûr de vouloir accepter cette commande ?'}
        />
      </View>
      <ScrollView style={{ flex: 1 }}>
        {orders.map((order, index) => (
          <OrderItem order={order} key={index} />
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: 'column',
          gap: 10,
          marginBottom: 25,
          paddingVertical: 10,
          width: '100%',
        }}
      >
        <AppButton
          onPress={() => bottomSheetRef.current?.close()}
          text={t('common.Cancel')}
          textStyle={{ color: colors.mainColor }}
          style={{ borderWidth: 1, borderColor: colors.mainColor }}
        />
        <PrimaryButton
          loading={isLoading}
          onPress={async () => await createParcel(orders)}
          text={t('common.Confirmer')}
          style={{ backgroundColor: colors.mainColor, width: '100%' }}
          textStyle={{ textAlign: 'center' }}
        />
      </View>
    </CustomBottomSheet>
  )
}

export default AcceptOrderSheet
