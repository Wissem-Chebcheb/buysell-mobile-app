import React, { FC } from 'react'
import { View } from 'react-native'
import { ItemCardProps } from './type'
import Animated, { FadeInDown } from 'react-native-reanimated'
import StoreCard from '@components/StoreCard'
import Config from 'react-native-config'
import ProductCard from '@components/ProductCard'
import EmptyStore from '@assets/png/nostore.png'
import EmptyArtisan from '@assets/png/noartisan.png'
import EmptyProduct from '@assets/png/noproduct.png'
import i18next from 'i18next'
import { calculReductionPart } from '@utils/format'

const getProfilePath = (item: any) => {
  if (item?.profilePath) {
    return {
      uri: `${Config.BASE_URL}/${item?.profilePath}`,
    }
  } else if (item?.storeName) {
    return EmptyStore
  } else {
    return EmptyArtisan
  }
}
const ItemCard: FC<ItemCardProps> = ({
  cardType,
  index,
  isGrid,
  item,
  loggedin,
  logoutBottomSheetRef,
  navigation,
  styles,
}) => {
  const discriptionLatin = item?.wilayaName + ', ' + item?.wilayaName
  const discriptionArab = item?.communeNameAr + ', ' + item?.communeNameAr
  const percentage =
    item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0
  const lang = i18next.language
  return (
    <View key={item?.id} style={isGrid && styles.cardWrapper}>
      {cardType === 'store' ? (
        <Animated.View
          key={item?.id}
          entering={FadeInDown.delay(index * 100)
            .duration(600)
            .springify()
            .damping(12)}
        >
          <StoreCard
            logoutBottomSheetRef={logoutBottomSheetRef}
            id={item?.id}
            logo={getProfilePath(item)}
            title={item?.storeName ?? item?.artisanTradeMark}
            description={lang === 'ar' ? discriptionArab : discriptionLatin}
            number={item?.offerCount}
            rating={item?.averageRating ? item?.averageRating : 0}
            totalRatings={item?.reviewCount}
            isStoreVerified={item?.isStoreVerified}
            isFavorited={item?.favoritedByUser}
            navigation={navigation}
            loggedin={loggedin}
            type={1}
            isGrid={isGrid}
            onPress={() =>
              navigation.navigate('StoreDetail', {
                id: item?.id,
                type: item?.storeName ? 'store' : 'artisan',
              })
            }
          />
        </Animated.View>
      ) : (
        <Animated.View
          key={item?.id}
          entering={FadeInDown.delay(index * 100)
            .duration(600)
            .springify()
            .damping(12)}
        >
          <ProductCard
            logoutBottomSheetRef={logoutBottomSheetRef}
            id={item?.id}
            logo={
              item?.picturePath
                ? {
                    uri: `${Config.BASE_URL}/${item?.picturePath}`,
                  }
                : EmptyProduct
            }
            title={item?.title}
            isStoreVerified={item?.isStoreVerified}
            storeName={item?.sellerName}
            price={item?.price}
            discount={item?.discount}
            rating={item?.averageRating ?? 0}
            totalRatings={item?.reviewCount ?? 0}
            percentage={percentage}
            navigation={navigation}
            loggedin={loggedin}
            isFavorited={item?.favoritedByUser}
            isInCart={item?.existsInCart}
            seller_type={item?.type}
            type={1}
            isGrid={isGrid}
            onPress={() =>
              navigation.navigate('ProductDetail', {
                productId: item?.id,
                categoryCode: item.categoryCode,
              })
            }
          />
        </Animated.View>
      )}
    </View>
  )
}

export default ItemCard
