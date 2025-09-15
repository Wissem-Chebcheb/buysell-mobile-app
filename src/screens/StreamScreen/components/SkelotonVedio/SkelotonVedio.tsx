import colors from '@config/colors'
import React from 'react'
import { ActivityIndicator, View } from 'react-native'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'
const SkelotonVedio = () => {
  return (
    <View
      style={{
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderRadius: 8,
        height: hp(100),
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingHorizontal: 30,
        paddingVertical: hp(20),
      }}
    >
      <ActivityIndicator
        style={{ position: 'absolute', left: wp(37), top: hp(37) }}
        size={wp(25)}
        color={colors.white}
      />
      <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
        <SkeletonPlaceholder.Item
          style={{
            position: 'absolute',
            right: 0,
            bottom: 10,
            alignItems: 'center',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={10} />
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={10} />
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={10} />

          {/* <TouchableOpacity style={{ padding: 10 }}>
                    <Feather name="more-vertical" color={'white'} style={{ fontSize: 25 }} />
                  </TouchableOpacity> */}
        </SkeletonPlaceholder.Item>
        <SkeletonPlaceholder.Item flexDirection="column" alignItems="flex-start">
          {/* <SkeletonPlaceholder.Item width={130} height={100} /> */}
          {/* <SkeletonPlaceholder.Item marginLeft={20}>
          <SkeletonPlaceholder.Item width={120} height={20} />
          <SkeletonPlaceholder.Item marginTop={6} width={80} height={20} />
        </SkeletonPlaceholder.Item> */}
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={0} backgroundColor={colors.dividerColor}>
        <SkeletonPlaceholder.Item
          style={{
            flex: 1,
            position: 'absolute',
            right: 0,
            bottom: '0%',
            alignItems: 'center',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <SkeletonPlaceholder.Item width={35} height={35} borderRadius={10} />
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={10} />
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={10} />

          {/* <TouchableOpacity style={{ padding: 10 }}>
                    <Feather name="more-vertical" color={'white'} style={{ fontSize: 25 }} />
                  </TouchableOpacity> */}
        </SkeletonPlaceholder.Item>
        <SkeletonPlaceholder.Item flexDirection="column" alignItems="flex-start">
          <SkeletonPlaceholder.Item
            width={185}
            height={96}
            flexDirection="column"
            paddingBottom={15}
            paddingTop={10}
            justifyContent="space-between"
            gap={10}
          >
            <View>
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={195}
                height={15}
                borderRadius={8}
              />
              <SkeletonPlaceholder.Item
                marginTop={6}
                width={110}
                height={15}
                borderRadius={8}
              />
            </View>

            <SkeletonPlaceholder.Item
              marginTop={2}
              width={195}
              height={32}
              borderRadius={10}
            />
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

export default SkelotonVedio
