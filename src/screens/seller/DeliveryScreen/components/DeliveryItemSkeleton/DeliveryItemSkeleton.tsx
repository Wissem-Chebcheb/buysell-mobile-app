import { View } from 'react-native'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'

const DeliveryItemSkeleton = () => {
  return (
    <SkeletonPlaceholder borderRadius={8} backgroundColor="#D9D9D9">
      <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
        <SkeletonPlaceholder.Item width="100%" height={56} backgroundColor={'#C0C0C0'} />
      </SkeletonPlaceholder.Item>
    </SkeletonPlaceholder>
  )
}

export default DeliveryItemSkeleton

export const renderSkeletons = (length = 10) => (
  <View style={{ flex: 1, width: '100%', rowGap: 10, overflow: 'hidden' }}>
    {Array.from({ length }, (_, index) => (
      <DeliveryItemSkeleton key={index} />
    ))}
  </View>
)
