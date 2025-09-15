import itemStyle from './style/index'
import { View, Image, Pressable } from 'react-native'
import colors from '@config/colors'
import { ProductItemDetailProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import PromoBadge from '@components/PromoBadge'
import { calculReductionPart, convertDateToLocaleFormat, formatPrice } from '@utils/format'
import i18next from 'i18next'
import RejectReasonDialog from '@components/RejectReasonDialog'
import { useState } from 'react'
import CustomImageModal from '@components/CustomImageModal'
const ProductItemDetail = ({
  id,
  title,
  views,
  image,
  price,
  discount,
  totalprice,
  totalamout,
  status,
  createdAt,
  t,
  deliveryMode,
  deliveryCompany,
  rejectionReason,
  updateAt,
  hasNoImage,
}: ProductItemDetailProps) => {
  const typeText = (() => {
    switch (status) {
      case 'draft':
        return t('seller_offers.draft')
      case 'pending':
        return t('seller_offers.pending')
      case 'active':
        return t('seller_offers.actif')
      case 'disabled':
        return t('seller_offers.disabled')
      default:
        return t('seller_offers.rejected')
    }
  })()

  const typeColor = (() => {
    switch (status) {
      case 'draft':
        return '#808080'
      case 'pending':
        return '#FF8900'
      case 'active':
        return '#00A4A4'
      case 'disabled':
        return colors.drak
      default:
        return colors.notificationColor
    }
  })()

  const styles = itemStyle(typeColor, i18next.language)
  const [open, setOpen] = useState(false)
  const openModal = () => setOpen(true)
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Body.B12 text={'ID : ' + id} color={colors.goodBlack} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          {rejectionReason && <RejectReasonDialog text={rejectionReason} />}
          <View>
            <View style={styles.badgeContainer}>
              <Body.B12 text={typeText} color={typeColor} fontWeight={'SemiBold'} />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.content}>
          <Pressable onPress={openModal}>
            <Image source={image} style={styles.img} />
          </Pressable>
          <View style={styles.contentContainer}>
            <Body.B12 color={colors.goodBlack} fontWeight={'Bold'} text={title} />
            {+discount > 0 && (
              <PromoBadge
                percentage={calculReductionPart(+price, +discount)}
                isLeft
                style={{ position: 'relative', top: 0, left: 0 }}
              />
            )}
            {/* <View style={{ flexDirection: 'row', gap: 5 }}>
              <Body.B12 color={colors.disabled} fontWeight={'Regular'} text={storeName + ''} />
            </View> */}
          </View>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <View style={styles.detailRow}>
          <View style={styles.separator} />
          <Body.B12 text={t('seller_offers.number_of_vues')} color={colors.goodBlack} />
          <Body.B12 text={views || 0} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
        </View>
        <View style={styles.detailRow}>
          <View style={styles.separator} />
          <Body.B12 text={t('seller_offers.price')} color={colors.goodBlack} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            {+discount > 0 && (
              <Body.B12
                text={`${formatPrice(+discount)} ${t('common.DA')}`}
                color={colors.goodBlack}
                fontWeight="SemiBold"
                style={{ paddingBottom: 10 }}
              />
            )}

            <Body.B12
              text={`${formatPrice(+price)} ${t('common.DA')}`}
              color={colors.goodBlack}
              style={{
                paddingBottom: 10,
                textDecorationLine: +discount > 0 ? 'line-through' : 'none',
              }}
            />
          </View>
        </View>
        <View style={styles.detailRow}>
          <View style={styles.separator} />
          <Body.B12 text={t('seller_offers.qty')} color={colors.goodBlack} />
          <Body.B12 text={totalamout} color={colors.goodBlack} style={{ paddingBottom: 10 }} />
        </View>
        {deliveryMode &&
          deliveryMode !== 'none' &&
          (deliveryCompany && deliveryCompany.length > 0 ? (
            <View style={[styles.detailRow, { justifyContent: 'space-between' }]}>
              <View style={styles.separator} />
              <Body.B12 text={t('delivery.delivery_company')} color={colors.goodBlack} />
              <Body.B12
                text={deliveryCompany.map((item) => item.designation).join(',')}
                color={colors.goodBlack}
                style={{ paddingBottom: 10, textAlign: 'right' }}
                numberOfLines={1}
              />
            </View>
          ) : (
            <View style={styles.detailRow}>
              <View style={styles.separator} />
              <Body.B12 text={t('seller_offers.delivery_mode')} color={colors.goodBlack} />
              <Body.B12
                text={t('delivery.personal_delivery')}
                color={colors.goodBlack}
                style={{ paddingBottom: 10 }}
              />
            </View>
          ))}
        <View style={styles.detailRow}>
          <View style={styles.separator} />
          <Body.B12 text={t('seller_offers.total_sold')} color={colors.goodBlack} />
          <Body.B12
            text={`${formatPrice(+totalprice)} ${t('common.DA')}`}
            color={colors.goodBlack}
            style={{ paddingBottom: 10 }}
          />
        </View>
        <View style={styles.detailRow}>
          <Body.B12 text={t('seller_offers.publication_dat')} color={colors.goodBlack} />
          <Body.B12
            text={convertDateToLocaleFormat(createdAt, i18next.language)}
            color={colors.goodBlack}
          />
        </View>
        <View style={styles.detailRow}>
          <Body.B12 text={t('seller_offers.modification_dat')} color={colors.goodBlack} />
          <Body.B12
            text={convertDateToLocaleFormat(updateAt, i18next.language)}
            color={colors.goodBlack}
          />
        </View>
      </View>
      {!hasNoImage && (
        <CustomImageModal
          imageIndex={0}
          images={[image]}
          isVisible={open}
          onclose={() => setOpen(false)}
        />
      )}
    </View>
  )
}

export default ProductItemDetail
