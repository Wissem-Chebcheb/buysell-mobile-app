import { RefObject } from 'react'
import { StyleSheet, View } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import ItemCard from '@screens/CategoryScreen/components/ItemCard/ItemCard'
import CardSkeleton from '@components/TopContentSection/component/CardSkeleton'

export interface renderItemsProps {
  index: number
  item: any
  navigation: NavigationProp<ParamListBase>
  loggedin: boolean
  logoutBottomSheetRef: RefObject<BottomSheetMethods>
  cardType?: string
}

export const renderItems = ({
  item,
  navigation,
  loggedin,
  logoutBottomSheetRef,
  cardType = 'store',
  index,
}: renderItemsProps) => (
  <ItemCard
    {...{
      // key: item?.id,
      index,
      item,
      navigation,
      isGrid: true,
      cardType,
      loggedin,
      styles,
      logoutBottomSheetRef,
    }}
  />
)

export const renderSkeleton = (isProduct?: boolean) => (
  <View style={styles.skeletonContainer}>
    {Array.from({ length: 10 }, (_, idx) => (
      <View key={idx} style={styles.cardWrapper}>
        <CardSkeleton isProduct={isProduct} />
      </View>
    ))}
  </View>
)

const styles = StyleSheet.create({
  cardWrapper: {
    width: '48%',
  },
  skeletonContainer: {
    width: '96%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  skeletonWrapper: {
    width: '48%',
  },
})
