import colors from '@config/colors'
import { View } from 'react-native'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'

const CardPlaceHolder = ({ isProduct }: { isProduct?: boolean }) => {
  return (
    <View
      style={{ backgroundColor: '#D9D9D9', borderRadius: 8, height: isProduct ? 244 : 200 }}
    >
      <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
        <SkeletonPlaceholder.Item
          flexDirection="column"
          alignItems="center"
          backgroundColor={'#C0C0C0'}
        >
          <SkeletonPlaceholder.Item
            width={isProduct ? 185 : 140}
            height={isProduct ? 150 : 104}
            borderTopLeftRadius={8}
            borderTopRightRadius={8}
          ></SkeletonPlaceholder.Item>
          <SkeletonPlaceholder.Item
            width={isProduct ? 185 : 140}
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
          {/* <SkeletonPlaceholder.Item width={130} height={100} /> */}
          {/* <SkeletonPlaceholder.Item marginLeft={20}>
          <SkeletonPlaceholder.Item width={120} height={20} />
          <SkeletonPlaceholder.Item marginTop={6} width={80} height={20} />
        </SkeletonPlaceholder.Item> */}
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  )
}

export default CardPlaceHolder
