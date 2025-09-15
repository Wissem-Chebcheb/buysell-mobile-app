import itemStyle from './style/index'
import { View, Image, TouchableOpacity, Pressable } from 'react-native'
import colors from '@config/colors'
import { OrderItemProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import PromoBadge from '@components/PromoBadge'
import { calculReductionPart, convertDateToLocaleFormat, formatPrice } from '@utils/format'
import { BadgeCheck } from 'lucide-react-native'
import i18next, { t } from 'i18next'
import { Checkbox } from 'react-native-paper'
import RejectReasonDialog from '@components/RejectReasonDialog'
import CustomImageModal from '@components/CustomImageModal'
import { useState } from 'react'
import IconVendor from '@components/IconVendor'

const HeaderSection = ({ full, id, rejected, badgeText, badgeColor, styles }: any) =>
  full && (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Body.B12 text={id} color={colors.goodBlack} />
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {rejected && <RejectReasonDialog text={rejected} />}

        <View style={styles.badgeContainer}>
          <Body.B12 text={badgeText} color={badgeColor} fontWeight={'SemiBold'} />
        </View>
      </View>
    </View>
  )

const InfoSection = ({
  image,
  title,
  price,
  discount,
  full,
  storePicture,
  storeName,
  number,
  styles,
  selecteds,
  badgeColor,
  onChecked,
  uuid,
  badgeText,
  isStoreVerified,
  openZoomImage,
  sellerType,
  isSeller,
}: any) => {
  return (
    <View style={styles.infoContainer}>
      <View style={styles.content}>
        {full ? (
          <Pressable onPress={openZoomImage}>
            <Image source={image} style={styles.img} />
          </Pressable>
        ) : (
          <View>
            <Image source={image} style={styles.img} />
          </View>
        )}
        <View style={styles.contentContainer}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 4 }}>
            <Body.B12
              color={colors.goodBlack}
              fontWeight={'Bold'}
              text={title}
              numberOfLines={1}
            />
            {+discount > 0 && full && (
              <PromoBadge
                percentage={calculReductionPart(+price, +discount)}
                isLeft
                style={{ position: 'relative', top: 0, left: 0 }}
              />
            )}
          </View>

          {!isSeller && (
            <View style={{ flexDirection: 'row', gap: 2, alignItems: 'center' }}>
              {sellerType && <IconVendor type={sellerType} />}

              {storePicture && (
                <Image
                  source={storePicture}
                  style={{ width: 20, height: 20, borderRadius: 20, marginHorizontal: 4 }}
                />
              )}

              <Body.B12 color={colors.disabled} fontWeight="Regular" text={storeName ?? ''} />
              {isStoreVerified && (
                <BadgeCheck
                  color={colors.white}
                  size={18}
                  fill={colors.goodGreen}
                  style={{ marginLeft: 4 }}
                />
              )}
            </View>
          )}

          {!full && (
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Body.B12
                color={colors.disabled}
                fontWeight={'Regular'}
                text={`${number} ${number && number > 1 ? t('common.items') : t('common.item')}`}
              />
              {+discount > 0 && (
                <PromoBadge
                  percentage={calculReductionPart(+price, +discount)}
                  isLeft
                  style={{ position: 'relative', top: 0, left: 0 }}
                />
              )}
            </View>
          )}
        </View>
      </View>
      {!full &&
        (selecteds || selecteds?.length === 0 ? (
          <Checkbox.Android
            status={selecteds?.includes(uuid ?? '') ? 'checked' : 'unchecked'}
            onPress={() => onChecked(uuid ?? '')}
            color={colors.mainColor}
          />
        ) : (
          <View>
            <View style={styles.badgeContainer}>
              <Body.B12 color={badgeColor} fontWeight={'SemiBold'} text={badgeText + ''} />
            </View>
          </View>
        ))}
    </View>
  )
}
const CustomerNameItem = ({
  isSeller,
  user,
  styles,
}: {
  isSeller: boolean
  user: any
  styles: any
}) =>
  isSeller ? (
    <View style={styles.detailRow}>
      <View style={styles.separator} />
      <Body.B12 text={t('seller_orders.client')} color={colors.goodBlack} />
      <Body.B12
        text={user?.lastName + ' ' + user?.firstName}
        color={colors.goodBlack}
        style={{ paddingBottom: 10 }}
      />
    </View>
  ) : (
    ''
  )
const QtyItem = ({
  isSeller,
  qty,
  styles,
  price,
  discount,
  user,
}: {
  user: any
  styles: any
  qty?: number
  isSeller: boolean
  price: string
  discount: number
}) =>
  !isSeller ? (
    <View style={styles.detailRow}>
      <View style={styles.separator} />
      <Body.B12
        text={isSeller ? t('seller_orders.client') : t('seller_offers.price')}
        color={colors.goodBlack}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
        {discount > 0 && (
          <Body.B12
            text={`${formatPrice(discount)} ${t('common.DA')}`}
            color={colors.goodBlack}
            fontWeight="SemiBold"
            style={{ paddingBottom: 10 }}
          />
        )}
        <Body.B12
          text={
            isSeller
              ? user?.lastName + ' ' + user?.firstName
              : `${formatPrice(+price)} ${t('common.DA')}`
          }
          color={colors.goodBlack}
          style={{
            paddingBottom: 10,
            textDecorationLine: !isSeller && discount > 0 ? 'line-through' : 'none',
          }}
        />
      </View>
    </View>
  ) : (
    ''
  )
const WilayaItem = ({
  isSeller,
  full,
  styles,
  province,
}: {
  isSeller: boolean
  full: boolean
  styles: any
  province: string
}) =>
  isSeller &&
  full && (
    <View style={styles.detailRow}>
      <View style={styles.separator} />
      <Body.B12 text={t('common.wilaya')} color={colors.goodBlack} />
      <Body.B12 text={province ?? ''} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
    </View>
  )
const CityItem = ({
  isSeller,
  full,
  styles,
  city,
}: {
  isSeller: boolean
  full: boolean
  styles: any
  city: string
}) =>
  isSeller &&
  full && (
    <View style={styles.detailRow}>
      {/* <View style={styles.separator} /> */}
      <Body.B12 text={t('common.city')} color={colors.goodBlack} />
      <Body.B12 text={city ?? ''} color={colors.goodBlack} />
    </View>
  )
const DeliveryCompanyNameItem = ({
  isSeller,
  full,
  styles,
  name,
}: {
  isSeller: boolean
  full: boolean
  styles: any
  name: string
}) =>
  full && (
    <View style={styles.detailRow}>
      {!isSeller && <View style={styles.separator} />}
      <Body.B12 text={t('delivery.delivery_company')} color={colors.goodBlack} />
      <Body.B12
        text={name ?? ''}
        color={colors.goodBlack}
        style={{ paddingBottom: !isSeller ? 10 : 0 }}
      />
    </View>
  )
const StoreNameItem = ({
  isSeller,
  full = false,
  styles,
  storeName,
  isStoreVerified,
}: {
  isSeller: boolean
  isStoreVerified: boolean
  styles: any
  storeName?: string
  full?: boolean
}) =>
  !isSeller &&
  !full && (
    <View style={styles.detailRow}>
      <Body.B12 text={t('common.Store')} color={colors.goodBlack} />
      <View style={styles.storeRow}>
        <Body.B12 text={storeName ?? ''} color={colors.goodBlack} />
        {isStoreVerified && (
          <BadgeCheck size={22} color={colors.white} fill={colors.goodGreen} />
        )}
      </View>
    </View>
  )
const Column1 = ({
  full,
  isSeller,
  styles,
  fullName,
  id,
}: {
  full: boolean
  isSeller: boolean
  styles: any
  fullName: string
  id: string
}) =>
  !full &&
  !isSeller && (
    <View style={styles.detailRow}>
      <View style={styles.separator} />
      <Body.B12 text={isSeller ? t('seller_orders.client') : 'ID'} color={colors.goodBlack} />
      <Body.B12
        text={isSeller ? fullName + '' : id}
        color={colors.goodBlack}
        style={{ paddingBottom: 10 }}
      />
    </View>
  )
const FooterSection = ({
  isSeller,
  full,
  date,
  province,
  city,
  address,
  deliveryAddress,
  deliveryCompany,
  price,
  discount,
  qty,
  styles,
  user,
  fullName,
  id,
  storeName,
  isStoreVerified,
  deliveryPrice,
  total,
}: any) => {
  return (
    <View style={{ gap: 10 }}>
      <Column1 full={full} fullName={fullName} id={id} isSeller={isSeller} styles={styles} />
      {full && (
        <>
          <CustomerNameItem {...{ isSeller, styles, user }} />
          <QtyItem {...{ isSeller, price, discount, styles, user, qty }} />
          <View style={styles.detailRow}>
            <View style={styles.separator} />
            <Body.B12
              text={isSeller ? t('common.phone_number') : t('common.qty')}
              color={colors.goodBlack}
            />
            <Body.B12
              text={isSeller ? deliveryAddress?.phoneNumber : qty}
              color={colors.goodBlack}
              style={{ paddingBottom: 10 }}
            />
          </View>
          {/* {!isSeller && (
            <View style={styles.detailRow}>
              <View style={styles.separator} />
              <Body.B12 text={t('delivery.delivery_fees')} color={colors.goodBlack} />
              <Body.B12
                text={deliveryPrice}
                color={colors.goodBlack}
                style={{ paddingBottom: 10 }}
              />
            </View>
          )} */}
        </>
      )}

      {/* {isSeller && ( */}
      {/* <View style={styles.detailRow}>
      <View style={styles.separator} />
      <Body.B12 text={t('common.prix')} color={colors.goodBlack} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
        <Body.B12
          text={`${formatPrice(price)} ${t('common.DA')}`}
          color={colors.goodBlack}
          style={{ paddingBottom: 10 }}
        />
      </View>
    </View> */}

      {/* )} */}
      {isSeller && (
        <>
          <View style={styles.detailRow}>
            <View style={styles.separator} />
            <Body.B12 text={t('seller_offers.price')} color={colors.goodBlack} />
            <Body.B12
              text={formatPrice(price)}
              color={colors.goodBlack}
              style={{ paddingBottom: 10 }}
            />
          </View>
          <View style={styles.detailRow}>
            <View style={styles.separator} />
            <Body.B12 text={t('common.qty')} color={colors.goodBlack} />
            <Body.B12 text={qty} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
          </View>
        </>
      )}
      {!full && !isSeller && (
        <>
          <View style={styles.detailRow}>
            <View style={styles.separator} />
            <Body.B12 text={t('seller_offers.price')} color={colors.goodBlack} />
            <Body.B12
              text={`${formatPrice(price)} ${t('common.DA')}`}
              color={colors.goodBlack}
              style={{
                paddingBottom: 10,
              }}
            />
          </View>
          <View style={styles.detailRow}>
            <View style={styles.separator} />
            <Body.B12 text={t('common.qty')} color={colors.goodBlack} />
            <Body.B12
              text={qty}
              color={colors.goodBlack}
              style={{
                paddingBottom: 10,
              }}
            />
          </View>
        </>
      )}
      <View style={styles.detailRow}>
        <View style={styles.separator} />
        <Body.B12 text={t('delivery.delivery_fees')} color={colors.goodBlack} />
        <Body.B12
          text={`${formatPrice(deliveryPrice)} ${t('common.DA')}`}
          color={colors.goodBlack}
          style={{
            paddingBottom: 10,
          }}
        />
      </View>
      <View style={styles.detailRow}>
        <View style={styles.separator} />
        <Body.B12 text={t('common.total')} color={colors.goodBlack} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          {discount > 0 && (
            <Body.B12
              text={`${formatPrice(total)} ${t('common.DA')}`}
              color={colors.goodBlack}
              fontWeight="SemiBold"
              style={{ paddingBottom: 10 }}
            />
          )}
          <Body.B12
            text={`${formatPrice(total)} ${t('common.DA')}`}
            color={colors.goodBlack}
            style={{
              paddingBottom: 10,
              textDecorationLine: discount > 0 ? 'line-through' : 'none',
            }}
          />
        </View>
      </View>
      {isSeller && (
        <View style={styles.detailRow}>
          <View style={styles.separator} />
          <Body.B12 text={t('seller_orders.Adresse')} color={colors.goodBlack} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Body.B12
              text={`${address ?? '-'}`}
              color={colors.goodBlack}
              style={{ paddingBottom: 10 }}
            />
          </View>
        </View>
      )}
      <WilayaItem {...{ full, isSeller, province, styles }} />
      <CityItem {...{ city, full, isSeller, styles }} />
      {deliveryCompany?.designation && (
        <>
          {isSeller && <View style={styles.separator2} />}
          <DeliveryCompanyNameItem
            {...{ name: deliveryCompany?.designation, full, isSeller, styles }}
          />
        </>
      )}
      {(!isSeller || !full) && (
        <View style={styles.detailRow}>
          <Body.B12 text={t('seller_orders.last_update')} color={colors.goodBlack} />
          <Body.B12 text={convertDateToLocaleFormat(date, 'fr')} color={colors.goodBlack} />
        </View>
      )}
      {/* <StoreNameItem {...{ isSeller, styles, storeName, isStoreVerified, full }} /> */}
    </View>
  )
}
const OrderItem = ({
  title,
  id,
  number,
  image,
  qty,
  status,
  full = false,
  onPress,
  storeName,
  rejected,
  storePicture,
  price,
  date,
  fullName,
  isSeller = false,
  user,
  address,
  deliveryAddress,
  deliveryCompany,
  uuid,
  t,
  selecteds,
  onChecked,
  containerStyle,
  province,
  city,
  discount,
  isStoreVerified,
  deliveryPrice,
  sellerType,
  total,
  hasNoImage,
}: OrderItemProps) => {
  const badgeText = (() => {
    switch (status) {
      case 'received':
        return t('seller_orders.received')
      case 'send':
        return t('seller_orders.send')
      case 'accepted':
        return t('seller_orders.accepted')
      case 'rejected':
        return t('seller_orders.rejected')
      case 'delivered':
        return t('seller_orders.delivered')
      case 'canceled':
        return t('seller_orders.canceled')
      case 'completed':
        return t('seller_orders.completed')
      case 'reviewed':
        return t('seller_orders.reviewed')
      default:
        return t('seller_orders.pending')
    }
  })()
  const badgeColor = (() => {
    switch (status) {
      case 'pending':
        return colors.warning
      case 'received':
        return colors.warning
      case 'send':
        return colors.purpleColor
      case 'accepted':
        return colors.primary
      case 'rejected':
        return colors.notificationColor
      case 'delivered':
        return colors.goodGreen
      case 'canceled':
        return colors.notificationColor
      case 'completed':
        return colors.goodBlack
      case 'reviewed':
        return colors.goodBlack
      default:
        return colors.drak
    }
  })()

  const styles = itemStyle(badgeColor, i18next.language)
  const [visible, setVisible] = useState(false)
  const openZoomImage = () => setVisible(true)
  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      onPress={onPress}
      disabled={full}
    >
      <HeaderSection {...{ styles, full, id, rejected, badgeText, badgeColor }} />
      <InfoSection
        {...{
          image,
          title,
          price,
          discount,
          full,
          storePicture,
          storeName,
          number,
          styles,
          selecteds,
          badgeColor,
          onChecked,
          uuid,
          badgeText,
          deliveryAddress,
          isStoreVerified,
          openZoomImage,
          sellerType,
          isSeller,
        }}
      />
      <FooterSection
        {...{
          isSeller,
          full,
          date,
          province,
          city,
          address,
          deliveryAddress,
          deliveryCompany,
          price,
          discount,
          qty,
          styles,
          user,
          fullName,
          id,
          storeName,
          isStoreVerified,
          deliveryPrice,
          total,
        }}
      />

      {full && image && !hasNoImage && (
        <CustomImageModal
          imageIndex={0}
          images={[image]}
          isVisible={visible}
          onclose={() => setVisible(false)}
        />
      )}
    </TouchableOpacity>
  )
}

export default OrderItem
