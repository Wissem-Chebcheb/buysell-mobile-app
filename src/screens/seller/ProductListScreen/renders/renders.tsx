/* eslint-disable @typescript-eslint/no-explicit-any */
import BottomSheet from '@gorhom/bottom-sheet'
import ProductItem from '../ProductItem'
import { convertDateToLocaleFormat } from '@utils/format'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import i18next from 'i18next'
import { Dispatch, SetStateAction } from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'

export const renderItem = ({
  item,
  bottomSheetRef,
  statusBottomSheetRef,
  setSelectedProductId,
  navigation,
  index,
  navigateToEditProduct,
}: {
  item: any
  bottomSheetRef: React.RefObject<BottomSheet>
  statusBottomSheetRef: React.RefObject<BottomSheet>
  setSelectedProductId: Dispatch<SetStateAction<string | undefined>>
  navigation: NavigationProp<ParamListBase>
  index: number
  navigateToEditProduct: (id: string) => void
}) => {
  return (
    <Animated.View
      key={item.id}
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
    >
      <ProductItem
        setSelectedProductId={setSelectedProductId}
        id={item.id}
        rejectionReason={item?.latestRejectionReason}
        navigation={navigation}
        bottomSheetRef={bottomSheetRef}
        statusBottomSheetRef={statusBottomSheetRef}
        title={item.title}
        price={item.price}
        hasActiveOrders={item?.hasActiveOrders}
        discount={item.discount}
        status={item.status}
        createdBy={{ firstName: item.createdByFistName, lastName: item.createdByLastName }}
        pictures={item.picturePath}
        date={convertDateToLocaleFormat(item.createdAt, i18next.language)}
        vue={item.totalViews}
        navigateToEditProduct={navigateToEditProduct}
      />
    </Animated.View>
  )
}
