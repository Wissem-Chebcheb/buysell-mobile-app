import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { useTopStoreScreenpresenter } from './TopStoreScreen.presenter'
import styles from './style'

type TopStoreScreenNavigationProp = NavigationProp<MainStackParamList, 'TopStore'>
export type TopStoreScreenRouteProp = RouteProp<MainStackParamList, 'TopStore'>
type Props = { navigation: TopStoreScreenNavigationProp; route: TopStoreScreenRouteProp }
type TopStoreScreenType = Readonly<Props>

export default function TopStoreScreen({ navigation, route }: TopStoreScreenType) {
  const {
    isLoading,
    isFetching,
    loadMore,
    storeRefetch,
    storeData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = useTopStoreScreenpresenter({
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
              cardType: 'store',
              index,
              item,
            })
          }
        />
      )}
    </View>
  )
}
