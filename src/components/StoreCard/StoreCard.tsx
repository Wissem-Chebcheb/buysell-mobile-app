import createCardStyles from './style/index'
import { View, Image, TouchableOpacity } from 'react-native'
import colors from '@config/colors'
import { Archive, BadgeCheck, Building2 } from 'lucide-react-native'
import AppText from '@components/basic/app_text'
import RatingBadge from '@components/RatingBadge'
import FavoriteBadge from '@components/FavoriteBadge'
import { PrimaryCardProps } from '@Types/global.types'
import Body from '@components/Text/Body'
import { t } from 'i18next'

const StoreCard = ({
  id,
  logo,
  title,
  description,
  number,
  rating,
  totalRatings,
  onPress,
  type,
  isGrid = true,
  isFavorited = false,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  isStoreVerified,
}: PrimaryCardProps) => {
  const styles = createCardStyles(type)
  return isGrid ? (
    <TouchableOpacity onPress={onPress} style={styles.storeCard}>
      <View style={{ width: '100%', height: type === 1 ? 104 : 150 }}>
        <FavoriteBadge
          loggedin={loggedin}
          logoutBottomSheetRef={logoutBottomSheetRef}
          isLeft={false}
          isFavorited={isFavorited}
          sellerId={id}
        />
        <Image source={logo} style={styles.cardImg} resizeMode="cover" />
        <RatingBadge rating={rating} totalRatings={totalRatings} />
      </View>

      <View style={styles.storeCardContent}>
        <View style={styles.storeTitleContent}>
          <AppText style={styles.storeCardTitle} text={title} numberOfLines={1} />
          {isStoreVerified && (
            <BadgeCheck size={20} color={colors.white} fill={colors.goodGreen} />
          )}
        </View>
        <View style={{ gap: 3 }}>
          <Body.B11
            text={description}
            color={colors.disabled}
            numberOfLines={1}
            fontWeight={'Medium'}
            lineHeight={20}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Archive size={20} fill={colors.purpleColor} color={colors.white} />
            <AppText
              style={styles.storeCardDescription}
              text={number + ' ' + t('common.product')}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity onPress={onPress} style={styles.storeCardGrid}>
      <View style={{ flex: 1, width: '100%' }}>
        <FavoriteBadge
          logoutBottomSheetRef={logoutBottomSheetRef}
          loggedin={loggedin}
          isLeft={true}
          isFavorited={isFavorited}
          sellerId={id}
        />
        <Image source={logo} style={styles.cardImgGrid} resizeMode="stretch" />
        <RatingBadge rating={rating} totalRatings={totalRatings} />
      </View>

      <View style={styles.storeCardContentGrid}>
        <View>
          <AppText style={styles.storeCardTitleGrid} text={title} numberOfLines={1} />

          <Body.B11
            text={description}
            fontWeight={'Medium'}
            numberOfLines={1}
            color={colors.disabled}
            lineHeight={20}
          />
        </View>
        <View style={{ flexDirection: 'row', width: '100%' }}>
          <Building2 size={20} fill={colors.purpleColor} color={colors.white} />
          <AppText style={styles.storeCardStore} text={t(`${t('common.Enterprise')}`)} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Archive size={20} fill={colors.purpleColor} color={colors.white} />
          <AppText
            style={styles.storeCardDescription}
            text={number + ` ${t('common.products')}`}
          />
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
          <AppText style={styles.storeCheckedBadgeText} text={t('common.verified_seller')} />
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default StoreCard
