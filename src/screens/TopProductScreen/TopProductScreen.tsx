import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { useTopProductScreenpresenter } from './TopProductScreen.presenter'
import styles from './style'

type TopProductScreenNavigationProp = NavigationProp<MainStackParamList, 'TopProduct'>
export type TopProductScreenRouteProp = RouteProp<MainStackParamList, 'TopProduct'>
type Props = { navigation: TopProductScreenNavigationProp; route: TopProductScreenRouteProp }
type TopProductScreenType = Readonly<Props>

export default function TopProductScreen({ navigation, route }: TopProductScreenType) {
  const {
    productIsLoading,
    productIsFetching,
    productLoadMore,
    productRefetch,
    productData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = useTopProductScreenpresenter({
    navigation,
    route,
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
