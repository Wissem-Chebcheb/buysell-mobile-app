/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from '@components/ProductCard'
import StoreCard from '@components/StoreCard'
import { FlatList, View, RefreshControl } from 'react-native'
import Config from 'react-native-config'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import EmptyStore from '@assets/png/nostore.png'
import EmptyProduct from '@assets/png/noproduct.png'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { calculReductionPart } from '@utils/format'
import colors from '@config/colors'

export const renderCards = (
  data: any[],
  type: string,
  navigation: NavigationProp<ParamListBase>,
  loggedin: boolean,
  loadMore: () => void,
  refreshPage: () => void,
  isLoading: boolean
) => {
  return (
    <FlatList
      refreshControl={
        <RefreshControl
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
          refreshing={isLoading}
          onRefresh={refreshPage}
        />
      }
      data={data}
      horizontal={false}
      numColumns={2}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        paddingVertical: 10,
        width: '100%',
      }}
      onEndReached={loadMore}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      renderItem={({ item, index }) => (
        <View key={item.id} style={{ maxWidth: '45%', marginLeft: '3%' }}>
          {type === 'product' ? (
            <Animated.View
              entering={FadeInDown.delay(index * 100)
                .duration(700)
                .springify()
                .damping(8)}
            >
              <ProductCard
                id={item?.id}
                logo={
                  item?.picturePath
                    ? {
                        uri: `${Config.BASE_URL}/${item?.picturePath}`,
                      }
                    : EmptyProduct
                }
                title={item.title}
                price={item.price}
                discount={item.discount}
                totalRatings={item.reviewCount ?? 0}
                storeName={item.sellerName}
                isStoreVerified={item.isStoreVerified}
                seller_type={item.type}
                rating={item?.averageRating}
                percentage={
                  item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0
                }
                type={2}
                navigation={navigation}
                loggedin={loggedin}
                isFavorited={true}
                isInCart={item.existsInCart}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              />
            </Animated.View>
          ) : (
            <Animated.View
              entering={FadeInDown.delay(index * 100)
                .duration(700)
                .springify()
                .damping(8)}
            >
              <StoreCard
                id={item.id}
                logo={
                  item?.profilePath
                    ? {
                        uri: `${Config.BASE_URL}/${item?.profilePath}`,
                      }
                    : EmptyStore
                }
                title={item.storeName}
                description={(item?.communeName ?? '') + ', ' + (item?.wilayaName ?? '')}
                number={item?.offerCount ?? 0}
                rating={item?.averageRating ? item?.averageRating : 0}
                totalRatings={item?.reviewCount ?? 0}
                isFavorited={true}
                isStoreVerified={item.isStoreVerified}
                loggedin={loggedin}
                type={2}
                onPress={() =>
                  navigation.navigate('StoreDetail', {
                    id: item.id,
                    type: 'store',
                  })
                }
              />
            </Animated.View>
          )}
        </View>
      )}
    />
  )
}
