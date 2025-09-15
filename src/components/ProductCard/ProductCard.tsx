import createCardStyles from './style/index'
import { View, Image, TouchableOpacity } from 'react-native'
import colors from '@config/colors'
import { BadgeCheck, Building2, UserCircle } from 'lucide-react-native'
import AppText from '@components/basic/app_text'
import RatingBadge from '@components/RatingBadge'
import FavoriteBadge from '@components/FavoriteBadge'
import { ProductCardProps } from '@Types/global.types'
import ShopBadge from '@components/ShopBadge'
import PromoBadge from '@components/PromoBadge'
import Body from '@components/Text/Body'
import { formatPrice } from '@utils/format'
import { t } from 'i18next'

const ProductCard = ({
  id,
  logo,
  title,
  storeName,
  price,
  discount,
  rating,
  totalRatings,
  percentage,
  onPress,
  type,
  isSeller = false,
  isGrid = true,
  vue = 0,
  isFavorited = false,
  isInCart = false,
  seller_type,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  isStoreVerified,
}: ProductCardProps) => {
  const getHeight = (isSeller: boolean, type: number) => {
    if (isSeller) return 'auto'
    if (type === 1) return 104
    return 150
  }
  const height = getHeight(isSeller, type)
  const styles = createCardStyles(type)
  return isGrid ? (
    <TouchableOpacity onPress={onPress} style={styles.productCard}>
      <View
        style={{
          width: '100%',
          height: isSeller ? 160 : height,
        }}
      >
        {percentage < 0 && <PromoBadge percentage={percentage} isLeft />}
        {!isSeller && (
          <>
            <FavoriteBadge
              logoutBottomSheetRef={logoutBottomSheetRef}
              isLeft={false}
              isFavorited={isFavorited}
              id={id}
              loggedin={loggedin}
            />
            <ShopBadge
              loggedin={loggedin}
              isLeft={false}
              isInCart={isInCart}
              logoutBottomSheetRef={logoutBottomSheetRef}
              id={id}
            />
          </>
        )}
        <Image
          source={logo}
          style={isSeller ? styles.cardImgSeller : styles.cardImg}
          resizeMode="cover"
        />
        {!isSeller && <RatingBadge rating={rating ?? 0} totalRatings={totalRatings} />}
      </View>

      <View style={styles.productCardContent}>
        <View
          style={{
            flexDirection: 'column',
            flex: 1,
            width: '100%',
            height: '100%',
          }}
        >
          <AppText style={styles.productCardTitle} text={title} numberOfLines={1} />
        </View>
        {isSeller && (
          <Body.B14
            text={`${vue} ${vue > 1 ? t('common.views') : t('common.view')}`}
            color={colors.disabled}
          />
        )}
        {!isSeller && (
          <View
            style={{
              flex: 1,
              height: '100%',
              justifyContent: 'flex-end',
              gap: 3,
            }}
          >
            <AppText
              style={styles.productCardPrice}
              text={formatPrice(+discount > 0 ? +discount : +price) + ` ${t('common.DA')}`}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-end',
                gap: 3,
                width: '100%',
              }}
            >
              {seller_type === 'artisan' ? (
                <UserCircle
                  size={20}
                  strokeWidth={1.5}
                  fill={colors.white}
                  color={colors.purpleColor}
                />
              ) : (
                <Building2 size={20} fill={colors.purpleColor} color={colors.white} />
              )}
              <AppText
                style={{ ...styles.productCardStore, maxWidth: '70%' }}
                numberOfLines={1}
                ellipsizeMode="tail"
                text={storeName + ''}
              />
              {isStoreVerified && (
                <BadgeCheck size={20} color={colors.white} fill={colors.goodGreen} />
              )}
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity onPress={onPress} style={styles.productCardGrid}>
      <View style={{ flex: 1, width: '100%' }}>
        {percentage < 0 && <PromoBadge percentage={percentage} isLeft={false} />}
        <FavoriteBadge
          loggedin={loggedin}
          logoutBottomSheetRef={logoutBottomSheetRef}
          isFavorited={isFavorited}
          isLeft={true}
          id={id}
        />
        <ShopBadge
          loggedin={loggedin}
          isLeft={false}
          logoutBottomSheetRef={logoutBottomSheetRef}
          id={id}
        />
        <Image source={logo} style={styles.cardImgGrid} resizeMode="cover" />
        <RatingBadge rating={rating ?? 0} totalRatings={totalRatings} />
      </View>

      <View style={styles.productCardContentGrid}>
        <AppText style={styles.productCardTitleGrid} text={title} numberOfLines={1} />
        <AppText
          style={styles.productCardPrice}
          text={formatPrice(+discount > 0 ? +discount : +price) + ` ${t('common.DA')}`}
        />
        <AppText style={styles.productCardDescription} text={'Bir Khadem, Alger'} />

        <View style={{ flexDirection: 'row', width: '100%' }}>
          {seller_type === 'artisan' ? (
            <UserCircle
              size={20}
              strokeWidth={1.5}
              fill={colors.white}
              color={colors.purpleColor}
            />
          ) : (
            <Building2 size={20} fill={colors.purpleColor} color={colors.white} />
          )}
          <AppText style={styles.productCardStore} text={storeName} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
            borderColor: colors.goodGreen,
            borderWidth: 1,
            paddingVertical: 2,
            paddingHorizontal: 10,
            borderRadius: 20,
          }}
        >
          <AppText style={styles.productCheckedBadgeText} text={t('common.verified_seller')} />
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default ProductCard
