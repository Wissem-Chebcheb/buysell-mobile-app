/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from '@components/ProductCard'
import StoreCard from '@components/StoreCard'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { StoreTop } from '@Types/store.types'
import { View } from 'react-native'
import Config from 'react-native-config'
import EmptyStore from '@assets/png/nostore.png'
import EmptyArtisan from '@assets/png/noartisan.png'
import EmptyProduct from '@assets/png/noproduct.png'
import i18next from 'i18next'
import BottomSheet from '@gorhom/bottom-sheet'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { calculReductionPart } from '@utils/format'

export const renderStores = ({
  item,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  index,
}: {
  item: StoreTop
  navigation: NavigationProp<ParamListBase>
  loggedin?: boolean
  logoutBottomSheetRef: React.RefObject<BottomSheet>
  index: number
}) => {
  const lang = i18next.language
  const discriptionLatin = item?.wilayaName + ', ' + item?.wilayaName
  const discriptionArab = item?.communeName + ', ' + item?.communeName
  return (
    <Animated.View
      pointerEvents={'box-none'}
      key={index}
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
      style={{ maxWidth: 140 }}
    >
      <StoreCard
        key={index}
        id={item.id}
        logo={
          item?.profilePath
            ? {
                uri: `${Config.BASE_URL}/${item?.profilePath}`,
              }
            : EmptyStore
        }
        title={item?.storeName}
        isStoreVerified={item?.isStoreVerified}
        description={lang === 'ar' ? discriptionArab : discriptionLatin}
        number={item?.offerCount}
        rating={item?.averageRating ? +item?.averageRating : 0}
        totalRatings={item?.reviewCount}
        isFavorited={item.favoritedByUser}
        navigation={navigation}
        logoutBottomSheetRef={logoutBottomSheetRef}
        loggedin={loggedin}
        type={1}
        onPress={() => {
          navigation.navigate('StoreDetail', {
            id: item.id,
            type: 'store',
          })
        }}
      />
    </Animated.View>
  )
}

export const renderArtisants = ({
  item,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  index,
}: {
  item: any
  navigation: NavigationProp<ParamListBase>
  loggedin?: boolean
  logoutBottomSheetRef: React.RefObject<BottomSheet>
  index: number
}) => (
  <Animated.View
    entering={FadeInDown.delay(index * 100)
      .duration(600)
      .springify()
      .damping(12)}
    style={{ maxWidth: 140 }}
  >
    <StoreCard
      id={item.id}
      logo={
        item?.profilePath
          ? {
              uri: `${Config.BASE_URL}/${item?.profilePath}`,
            }
          : EmptyArtisan
      }
      title={item?.artisanTradeMark}
      description={item?.name + ', ' + item?.name}
      number={item?.productCount}
      rating={item?.averageRating ? item?.averageRating : 0}
      isFavorited={item.favoritedByUser}
      totalRatings={item?.reviewCount}
      navigation={navigation}
      logoutBottomSheetRef={logoutBottomSheetRef}
      loggedin={loggedin}
      type={1}
      onPress={() =>
        navigation.navigate('StoreDetail', {
          id: item.id,
          type: 'artisan',
        })
      }
    />
  </Animated.View>
)

export const renderProducts = ({
  item,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  index,
}: {
  item: any
  navigation: NavigationProp<ParamListBase>
  loggedin?: boolean
  logoutBottomSheetRef: React.RefObject<BottomSheet> | null
  index: number
}) => {
  return (
    <Animated.View
      key={index}
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
      style={{ width: 185 }}
    >
      <ProductCard
        key={index}
        id={item?.id}
        logo={
          item?.picturePath
            ? {
                uri: `${Config.BASE_URL}/${item?.picturePath}`,
              }
            : EmptyProduct
        }
        title={item?.title}
        storeName={item?.sellerName}
        price={item?.price}
        isStoreVerified={item?.isStoreVerified}
        discount={item?.discount}
        logoutBottomSheetRef={logoutBottomSheetRef}
        rating={item?.averageRating || 0}
        percentage={
          item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0
        }
        totalRatings={item?.reviewCount || 0}
        type={2}
        isFavorited={item?.favoritedByUser}
        isInCart={item?.existsInCart}
        seller_type={item?.type}
        navigation={navigation}
        loggedin={loggedin}
        onPress={() =>
          navigation.navigate('ProductDetail', {
            productId: item?.id,
          })
        }
      />
    </Animated.View>
  )
}
export const renderVideos = ({ index }: { index: number }) => <></>
