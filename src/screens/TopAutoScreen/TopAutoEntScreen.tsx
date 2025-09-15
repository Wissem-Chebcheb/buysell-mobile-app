import React from 'react'
import { View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { MainStackParamList } from '@Types/global.types'
import TopItems from '@components/TopItems'
import { renderItems, renderSkeleton } from '@components/TopItems/renders/renders'
import { useTopAutoEntScreenpresenter } from './TopAutoEntScreen.presenter'
import styles from './style'

type TopAutoEntrepreneurScreenNavigationProp = NavigationProp<
  MainStackParamList,
  'TopAutoEntrepreneur'
>
type TopAutoEntrepreneurScreenRouteProp = RouteProp<MainStackParamList, 'TopAutoEntrepreneur'>
type Props = {
  navigation: TopAutoEntrepreneurScreenNavigationProp
  route: TopAutoEntrepreneurScreenRouteProp
}
type TopAutoEntrepreneurScreenType = Readonly<Props>

export default function TopAutoEntScreen({
  navigation,
  route,
}: TopAutoEntrepreneurScreenType) {
  const { category } = route.params
  const {
    isLoading,
    isFetching,
    loadMore,
    autoEntRefetch,
    autoEntData,
    loggedin,
    guestSheetRef,
    snapPoints,
  } = useTopAutoEntScreenpresenter({
    navigation,
    category,
  })

  return (
    <View style={styles.container}>
      {(isLoading || isFetching) && renderSkeleton()}
      {autoEntData && autoEntData?.length > 0 && (
        <TopItems
          data={autoEntData}
          navigation={navigation}
          isLoading={isLoading}
          isFetching={isFetching}
          onRefresh={autoEntRefetch}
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
