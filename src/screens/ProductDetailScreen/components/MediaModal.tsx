import ProgressBar from '@screens/StreamScreen/components/ProgressBar'
import { CustomLoader } from '@screens/StreamScreen/components/ReelItem/ReelItem'
import { X } from 'lucide-react-native'
import React, { useRef, useState } from 'react'
import { View, TouchableOpacity, Modal, StyleSheet, Dimensions } from 'react-native'
import Config from 'react-native-config'
import Video, { OnLoadData, OnProgressData, VideoRef } from 'react-native-video'
import Ionicons from 'react-native-vector-icons/Ionicons'

export default function MediaModal({
  offerId,
  onClose,
  visible,
}: {
  offerId: string
  onClose: () => void
  visible: boolean
}) {
  const videoUrl = `${Config.STREAMING_URL}/api/v1/video-stream/play/${offerId}`
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isLoading, setLoading] = useState(true)
  const [paused, setPaused] = useState(false)
  const [mute, setMute] = useState(false)

  const handleProgress = (data: OnProgressData) => {
    setProgress(data.currentTime / duration)
  }
  const handleLoad = (data: OnLoadData) => {
    setDuration(data.duration)
  }
  const videoRef = useRef<VideoRef>(null)

  const handleEnd = () => {
    if (videoRef.current) {
      videoRef?.current?.seek(0)
    }
  }
  return (
    <>
      <Modal
        onRequestClose={onClose}
        visible={visible}
        animationType="slide"
        transparent={true}
      >
        {!isLoading && paused && (
          <TouchableOpacity
            style={styles.btnPaused}
            onPress={() => setPaused((prev) => !prev)}
          >
            <View style={styles.btnPaused}>
              <Ionicons
                name="play"
                style={{
                  fontSize: 82,
                  color: 'rgba(224, 222, 222,1)',
                  borderRadius: 100,
                }}
              />
            </View>
          </TouchableOpacity>
        )}
        <View style={styles.modalContainer}>
          <Video
            ref={videoRef}
            renderLoader={() =>
              CustomLoader({
                hasError: false,
              })
            }
            muted={isLoading || mute}
            onReadyForDisplay={() => {
              setLoading(false)
            }}
            onLoad={handleLoad}
            onProgress={handleProgress}
            source={{ uri: videoUrl, type: 'M3U8' }}
            style={styles.video}
            controls={false}
            resizeMode="contain"
            onEnd={handleEnd}
            volume={1}
            paused={paused}
          />
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X color={'#fff'} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => setPaused((prev) => !prev)}
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            width: '100%',
            height: '90%',
          }}
        />
        {mute && !paused && (
          <Ionicons
            name="volume-mute"
            style={{
              fontSize: 52,
              color: 'white',
              position: 'absolute',
              top: windowHeight / 2.5,
              left: windowWidth / 2.5,
              backgroundColor: 'rgba(52,52,52,0.3)',
              borderRadius: 100,
              padding: mute ? 10 : 0,
            }}
          />
        )}
        <View
          style={{
            justifyContent: 'center',
            paddingBottom: 30,
            backgroundColor: 'black',
          }}
        >
          <ProgressBar
            mute={mute}
            onMuted={() => setMute((prev) => !prev)}
            styleContainer={{ width: '90%' }}
            progress={progress}
          />
        </View>
      </Modal>
    </>
  )
}
const windowWidth = Dimensions.get('screen').width
const windowHeight = Dimensions.get('screen').height
const styles = StyleSheet.create({
  thumbnail: {
    width: 150,
    height: 100,
    backgroundColor: '#ccc',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    zIndex: 655,
    right: 10,
  },
  btnPaused: {
    top: windowHeight / 5,
    left: windowWidth / 5,
    position: 'absolute',
    zIndex: 55,
    borderRadius: 10,
  },
})
