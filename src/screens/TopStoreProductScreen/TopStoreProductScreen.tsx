import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { useTopStoreProductScreenpresenter } from './TopStoreProductScreen.presenter'
import styles from './style'

type TopStoreProductScreenNavigationProp = NavigationProp<
  MainStackParamList,
  'TopStoreProduct'
>
type TopStoreProductScreenRouteProp = RouteProp<MainStackParamList, 'TopStoreProduct'>
type Props = {
  navigation: TopStoreProductScreenNavigationProp
  route: TopStoreProductScreenRouteProp
}
type TopStoreProductScreenType = Readonly<Props>

export default function TopStoreProductScreen({
  navigation,
  route,
}: TopStoreProductScreenType) {
  const { storeId, storeName } = route.params
  const {
    productIsLoading,
    productIsFetching,
    productLoadMore,
    productRefetch,
    productData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = useTopStoreProductScreenpresenter({
    navigation,
    storeId,
    storeName,
  })

  return (
    <View style={styles.container}>
      {productIsLoading && renderSkeleton()}
      {productData && productData?.length > 0 && (
        <TopItems
          data={productData}
          navigation={navigation}
          isLoading={productIsLoading}
          isFetching={productIsFetching}
          onRefresh={productRefetch}
          loadMore={productLoadMore}
          snapPoints={snapPoints}
          guestSheetRef={guestSheetRef}
          renderItem={({ item, index }) =>
            renderItems({
              navigation,
              loggedin,
              logoutBottomSheetRef: guestSheetRef,
              cardType: 'product',
              index,
              item,
            })
          }
        />
      )}
    </View>
  )
}
