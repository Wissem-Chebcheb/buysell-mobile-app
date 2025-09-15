import React, { FC } from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { Section, VideoProps } from '@Types/global.types'
import Config from 'react-native-config'
import LinearGradient from 'react-native-linear-gradient'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'
import { calculReductionPart } from '@utils/format'
import IconVendor from '@components/IconVendor'
import PromoBadge from '@components/PromoBadge'
import { BadgeCheck, Play } from 'lucide-react-native'
import colors from '@config/colors'
interface VideoCardProps {
  navigation: NavigationProp<ParamListBase>
  index: number
  video: VideoProps
  filters: Section['filters']
}
const InfoVideo = ({ video }: { video: VideoCardProps['video'] }) => (
  <View
    style={{
      paddingHorizontal: wp(3),
      paddingBottom: hp(2),
      flexDirection: 'column',
      gap: hp(1),
    }}
  >
    <Text
      style={{
        fontSize: hp(1.6),
        fontWeight: 'bold',
        fontFamily: 'Inter-Bold',
        color: 'white',
        zIndex: 12,
      }}
    >
      {video.offerTitle}
    </Text>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: wp(1), zIndex: 160 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: wp(2) }}>
        <IconVendor type={video.type} />
        <Text
          style={{ fontSize: hp(1.4), maxWidth: wp(30), fontWeight: '700', color: 'white' }}
        >
          {video.storeName}
        </Text>
      </View>
      {video.isStoreVerified && (
        <BadgeCheck size={hp(2.3)} fill={colors.goodGreen} color={colors.white} />
      )}
    </View>
  </View>
)
const VideoCard: FC<VideoCardProps> = ({ navigation, index, video, filters }) => {
  return (
    <Animated.View
      key={index}
      entering={FadeInDown.delay(index * 100)
        .duration(600)
        .springify()
        .damping(12)}
    >
      <Pressable
        style={styles.Container}
        onPress={() =>
          navigation.navigate('Stream', {
            offerId: video.offer_id,
            activityCode: filters.activityCode,
            categoryCode: filters.categoryCode,
            subCategoryCode: filters.subCategoryCode,
            orderBy: filters.orderBy,
          })
        }
      >
        {+video?.discount > 0 && (
          <PromoBadge
            percentage={calculReductionPart(+video.price, +video.discount)}
            isLeft
            style={{ top: 10 }}
          />
        )}
        <Image
          style={styles.ImgContent}
          source={{
            uri: video?.offerPicturePath
              ? `${Config.BASE_URL}/${video?.offerPicturePath}`
              : `${Config.STREAMING_URL}/api/v1/video-stream/thumbnail/${video.offer_id}`,
          }}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.9)']}
          style={styles.linearSection}
          start={{ x: 0.5, y: video?.offerPicturePath ? 0 : 1 }}
          end={{ x: 0.5, y: 1 }}
        />
        <InfoVideo video={video} />
        <Play style={styles.playView} fill={colors.white} color={'white'} size={hp(8)} />
      </Pressable>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  Container: {
    width: wp(43),
    height: hp(32),
    borderRadius: 20,
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  ImgContent: {
    height: hp(32),
    width: wp(43),
    resizeMode: 'cover',
    borderRadius: 20,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
  },
  VideoContent: {
    width: '100%',
    position: 'absolute',
    top: 0,
    height: '100%',
    zIndex: 10,
  },
  linearSection: {
    width: wp(43),
    height: hp(32),
    position: 'absolute',
    bottom: 0,
    borderRadius: 20,
  },
  footerStore: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  playView: {
    position: 'absolute',
    left: wp(13),
    top: hp(12),
    zIndex: 150,
  },
})
export default VideoCard
