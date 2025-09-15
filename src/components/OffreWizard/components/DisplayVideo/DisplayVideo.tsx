import colors from '@config/colors'
import { CustomLoader } from '@screens/StreamScreen/components/ReelItem/ReelItem'
import { hp } from '@utils/constants'
import { Play, Trash2 } from 'lucide-react-native'
import React from 'react'
import { TouchableOpacity, View, ActivityIndicator } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Video from 'react-native-video'

const ButtonDelete = ({
  removeVideo,
  removeLoading,
}: {
  removeVideo: () => void
  removeLoading: boolean
}) => (
  <TouchableOpacity
    style={{
      backgroundColor: colors.white,
      borderRadius: 50,
      padding: 5,
      top: 5,
      right: 4,
      zIndex: 250,
      position: 'absolute',
    }}
    onPress={removeVideo}
  >
    {removeLoading ? (
      <ActivityIndicator size={20} color={colors.disabled} />
    ) : (
      <Trash2 color={colors.drak} size={20} />
    )}
  </TouchableOpacity>
)
const IconPlay = () => (
  <View
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 200,
    }}
  >
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
      }}
    >
      <Play color={colors.white} fill={colors.white} strokeWidth={5.5} size={hp(5)} />
    </View>
  </View>
)
const DisplayVideo = ({
  uri,
  removeVideo,
  openVideo,
  removeLoading,
  videoOffre,
}: {
  uri: string
  removeVideo: () => void
  openVideo: () => void
  removeLoading: boolean
  videoOffre?: boolean
}) => {
  return (
    <TouchableOpacity
      style={{
        width: 150,
        height: 160,
        borderRadius: 10,
        overflow: 'hidden',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={openVideo}
    >
      <ButtonDelete removeLoading={removeLoading} removeVideo={removeVideo} />
      <IconPlay />
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
        }}
      >
        <Video
          renderLoader={CustomLoader}
          source={{
            uri,
            type: videoOffre ? 'M3U8' : 'mov',
          }}
          controls={false}
          muted={false}
          style={{ width: '100%', height: '100%' }}
          volume={1}
          resizeMode="cover"
          paused={true}
          pictureInPicture
        />
      </View>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.2)']}
        style={{
          width: 150,
          height: 170,
          position: 'absolute',
          bottom: 0,
          zIndex: 150,
          borderRadius: 20,
        }}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
    </TouchableOpacity>
  )
}

export default DisplayVideo
