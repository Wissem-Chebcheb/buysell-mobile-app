/* eslint-disable @typescript-eslint/no-explicit-any */
import CardPlaceHolder from '@screens/home_page/components/CardPlaceHolder/CardPlaceHolder'
import { View } from 'react-native'
export const renderSkeleton = () => {
  const skeletonData = Array.from({ length: 10 }, (_, index) => index + 1)

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 10,
        flexWrap: 'wrap',
        paddingHorizontal: 6,
      }}
    >
      {skeletonData.map((item, index) => (
        <View key={item} style={{ maxWidth: '48%' }}>
          <CardPlaceHolder />
        </View>
      ))}
    </View>
  )
}

// export const renderCards = (
//   data: any,
//   cardType: string,
//   navigation: any,
//   styles: any,
//   isGrid: boolean,
//   loggedin: boolean,
//   logoutBottomSheetRef: RefObject<BottomSheet>
// ) => {
//   const lang = i18next.language
//   return data.map((item: any, index: number) => {
//     const discriptionLatin = item?.name + ', ' + item?.name
//     const discriptionArab = item?.nameAr + ', ' + item?.nameAr
//     return (

//     )
//   })
// }
