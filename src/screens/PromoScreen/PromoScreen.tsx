import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { usePromoScreenpresenter } from './PromoScreen.presenter'
import styles from './style'

type PromoScreenNavigationProp = NavigationProp<MainStackParamList, 'promo'>
export type PromoScreenRouteProp = RouteProp<MainStackParamList, 'promo'>
type Props = { navigation: PromoScreenNavigationProp; route: PromoScreenRouteProp }
type PromoScreenType = Readonly<Props>

export default function PromoStoreScreen({ navigation, route }: PromoScreenType) {
  const {
    isLoading,
    isFetching,
    loadMore,
    storeRefetch,
    storeData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = usePromoScreenpresenter({
    navigation,
    route,
  })

  return (
    <View style={styles.container}>
      {isLoading && renderSkeleton()}
      {storeData && storeData?.length > 0 && (
        <TopItems
          data={storeData}
          navigation={navigation}
          isLoading={isLoading}
          isFetching={isFetching}
          onRefresh={storeRefetch}
          loadMore={loadMore}
          snapPoints={snapPoints}
          guestSheetRef={guestSheetRef}
          renderItem={({ item, index }) =>
            renderItems({
              navigation,
              loggedin,
              logoutBottomSheetRef: guestSheetRef,
              cardType: route.params.promoType,
              index,
              item: item.itemData,
            })
          }
        />
      )}
    </View>
  )
}
