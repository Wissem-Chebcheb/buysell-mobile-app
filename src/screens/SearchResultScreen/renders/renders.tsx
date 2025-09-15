/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from '@components/ProductCard'
import StoreCard from '@components/StoreCard'
import { FlatList, View } from 'react-native'
import Config from 'react-native-config'
import EmptyProduct from '@assets/png/noproduct.png'
import { RefObject } from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { calculReductionPart } from '@utils/format'

export const renderCards = (
  data: any,
  type: string,
  navigation: any,
  logoutBottomSheetRef: RefObject<BottomSheet> | null,
  navigateDetail: (productUd: string) => void,
  loggedin?: boolean
) => {
  const isStore = type === 'store'
  return (
    <FlatList
      contentContainerStyle={{ paddingVertical: 10, gap: 10 }}
      {...(!isStore ? { numColumns: 2 } : {})}
      horizontal={isStore}
      data={data}
      renderItem={({ item, index }) => (
        <View key={item.id} style={{ maxWidth: '48%' }}>
          {type === 'product' ? (
            <Animated.View
              entering={FadeInDown.delay(index * 100)
                .duration(700)
                .springify()
                .damping(12)}
              style={{ marginLeft: index % 2 === 0 ? '5%' : 0 }}
            >
              <ProductCard
                logoutBottomSheetRef={logoutBottomSheetRef}
                logo={
                  item?.picturePath
                    ? {
                        uri: `${Config.BASE_URL}/${item?.picturePath}`,
                      }
                    : EmptyProduct
                }
                title={item.title}
                loggedin={loggedin}
                navigation={navigation}
                price={item.price}
                isStoreVerified={item.isStoreVerified}
                discount={item.discount}
                rating={item.rating}
                totalRatings={item.totalRatings}
                storeName={item.storeName || item.sellerName}
                percentage={
                  item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0
                }
                type={2}
                onPress={() => navigateDetail(item?.id)}
              />
            </Animated.View>
          ) : (
            <StoreCard
              logoutBottomSheetRef={logoutBottomSheetRef}
              id={item?.id}
              logo={item.logo}
              title={item.title}
              description={item.description}
              number={item.number}
              rating={item.rating}
              totalRatings={item.totalRatings}
              loggedin={loggedin}
              navigation={navigation}
              type={2}
              onPress={() =>
                navigation.navigate('StoreDetail', {
                  title: item.title,
                  logo: item.logo,
                  disabled: item.disabled,
                })
              }
            />
          )}
        </View>
      )}
    />
  )
}
