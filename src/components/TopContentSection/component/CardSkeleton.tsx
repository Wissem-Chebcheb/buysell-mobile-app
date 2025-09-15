import colors from '@config/colors'
import { View } from 'react-native'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'

const CardSkeleton = ({ isProduct = false }: { isProduct?: boolean }) => {
  return (
    <View
      style={{
        overflow: 'hidden',
        backgroundColor: '#D9D9D9',
        borderRadius: 8,
        height: isProduct ? 244 : 200,
      }}
    >
      <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
        <SkeletonPlaceholder.Item
          flexDirection="column"
          alignItems="center"
          backgroundColor={'#C0C0C0'}
        >
          <SkeletonPlaceholder.Item
            // width={isProduct ? 185 : 140}
            width="100%"
            height={isProduct ? 150 : 104}
            borderTopLeftRadius={8}
            borderTopRightRadius={8}
          ></SkeletonPlaceholder.Item>
          <SkeletonPlaceholder.Item
            // width={isProduct ? 185 : 140}
            width="100%"
            height={96}
            flexDirection="column"
            paddingBottom={15}
            paddingTop={10}
            justifyContent="space-between"
          >
            <SkeletonPlaceholder.Item
              marginLeft={10}
              marginTop={6}
              width={90}
              height={12}
              borderRadius={8}
            />
            <View style={{ marginLeft: 10 }}>
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={80}
                height={12}
                borderRadius={8}
              />
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={65}
                height={12}
                borderRadius={8}
              />
            </View>
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  )
}

export default CardSkeleton
