import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { useTopArtisanScreenpresenter } from './TopArtisanScreen.presenter'
import styles from './style'

type TopArtisanScreenNavigationProp = NavigationProp<MainStackParamList, 'TopArtisan'>
type TopArtisanScreenRouteProp = RouteProp<MainStackParamList, 'TopArtisan'>
type Props = { navigation: TopArtisanScreenNavigationProp; route: TopArtisanScreenRouteProp }
type TopArtisanScreenType = Readonly<Props>

export default function TopArtisanScreen({ navigation, route }: TopArtisanScreenType) {
  const { category } = route.params
  const {
    isLoading,
    isFetching,
    loadMore,
    artisanRefetch,
    artisanData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = useTopArtisanScreenpresenter({
    navigation,
    category,
  })

  return (
    <View style={styles.container}>
      {(isLoading || isFetching) && renderSkeleton()}
      {artisanData && artisanData?.length > 0 && (
        <TopItems
          data={artisanData}
          navigation={navigation}
          isLoading={isLoading}
          isFetching={isFetching}
          onRefresh={artisanRefetch}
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
