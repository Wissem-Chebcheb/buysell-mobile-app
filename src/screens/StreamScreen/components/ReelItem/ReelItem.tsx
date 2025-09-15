import Ionicons from 'react-native-vector-icons/Ionicons'
import AntDesign from 'react-native-vector-icons/AntDesign'
// import { useVideoPlayer, VideoView } from "expo-video";
import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  Image,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { ReelProps } from '@Types/global.types'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import Video, {
  OnLoadData,
  OnProgressData,
  OnVideoErrorData,
  VideoRef,
} from 'react-native-video'
import colors from '@config/colors'
import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  EllipsisVertical,
  TriangleAlert,
} from 'lucide-react-native'
import {
  useFavoriteProductMutation,
  useLikeProductMutation,
} from '@services/redux/features/product/productApi'
import { StreamScreenNavigationProp } from '@screens/StreamScreen/StreamScreen'
import { calculReductionPart, formatPrice } from '@utils/format'
import { hp, wp } from '@utils/constants'
import OptionReelBottomSheet from '../OptionReelBottomSheet'
import BottomSheet from '@gorhom/bottom-sheet'
import { t } from 'i18next'
import { checkAuthAndRedirect, exit } from '@utils/general'
import { useFocusEffect } from '@react-navigation/native'
import { UserRes } from '@Types/auth.types'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { logError } from '@utils/firebase'
import ProgressBar from '../ProgressBar'
const windowWidth = Dimensions.get('screen').width
const windowHeight = Dimensions.get('screen').height

export const CustomLoader = ({ hasError }: { hasError: boolean }) => {
  if (hasError) {
    return (
      <View style={styles.errorContent}>
        <TriangleAlert size={50} color="#ff6b6b" />
        <Text style={styles.errorTitle}> {t('stream.error_title')}</Text>
        <Text style={styles.errorMessage}>
          La vidéo n'est pas disponible. Veuillez réessayer plus tard
        </Text>
        {/* <TouchableOpacity style={styles.retryButton} onPress={retryVideo}>
          <RefreshCcw size={20} color="#fff" />
          <Text style={styles.retryButtonText}>{t('network.retry')}</Text>
        </TouchableOpacity> */}
      </View>
    )
  }
  return (
    <View style={{ width: windowWidth, height: windowHeight * 0.9, position: 'relative' }}>
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.mainColor} />
      </View>
    </View>
  )
}
interface ReelItemProps extends ReelProps {
  currentIndex: number
  index: number
  navigation: StreamScreenNavigationProp['navigation']
  loggedin: boolean
  userData: UserRes['user']
  countComments: number
  bottomSheetGuest: RefObject<BottomSheet>
  openModalComment: () => void
  viewHeight: any
  setMute: React.Dispatch<React.SetStateAction<boolean>>
  mute: boolean
}
const ReelItem = ({
  totalLikes,
  favoritedByUser,
  isProcessing,
  offer_id,
  offerTitle,
  path,
  price,
  storeId,
  storeName,
  tags,
  totalShares,
  videoId,
  discount,
  offerPictureId,
  sellerType,
  storePic,
  storeProfilePath,
  likedByUser,
  currentIndex,
  index,
  navigation,
  loggedin,
  userData,
  countComments,
  bottomSheetGuest,
  commentCount,
  viewHeight,
  isStoreVerified,
  openModalComment,
  setMute,
  mute,
}: ReelItemProps) => {
  const videoRef = useRef<VideoRef>(null)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const bottomSheetFlag = useRef<BottomSheet>(null)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [like, setLike] = useState<boolean>(likedByUser)
  const [isFavorited, setIsFavorited] = useState<boolean>(false)
  const [totalLikesState, setTotalLikes] = useState(totalLikes)
  const [paused, setPaused] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const [isSeeking, setIsSeeking] = useState(false)
  const getProfileImageUri = () => {
    if (storeProfilePath) {
      return {
        uri: `${Config.BASE_URL}/${storeProfilePath}`,
      }
    }
    return EmptyImg
  }
  const handleProgress = (data: OnProgressData) => {
    if (!isSeeking) {
      setProgress(data.currentTime / duration)
    }
  }

  const handleLoad = (data: OnLoadData) => {
    setHasError(false)
    setDuration(data.duration)
  }
  const handleEnd = () => {
    if (videoRef.current) {
      videoRef?.current?.seek(0)
    }
  }
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => setIsSeeking(true),
      onPanResponderMove: (e, gestureState) => {
        const position = gestureState.moveX
        if (position >= 0 && position <= windowWidth * 0.9) {
          const seekTime = (position / windowWidth) * 0.9 * duration
          setProgress((position / windowWidth) * 0.9)
          videoRef?.current?.seek(seekTime)
        }
      },
      onPanResponderRelease: () => setIsSeeking(false),
    })
  ).current
  const [likeMutation] = useLikeProductMutation()

  const [favoriteProductMutation, { isLoading: loadingFavoriteProduct }] =
    useFavoriteProductMutation()

  const handleLike = async () => {
    // setTotalLikes
    bottomSheetRef.current?.close()
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return
    await likeMutation({ id: offer_id }).unwrap()
    like ? setTotalLikes((prev) => prev - 1) : setTotalLikes((prev) => prev + 1)
    setLike((prev) => !prev)
  }
  const Price = discount ? parseFloat(discount) : price
  const Discount = parseFloat(discount ?? '')
  const reduction = calculReductionPart(parseFloat(price), Discount)
  const navigateToDetailProduct = () => {
    setMute(true)
    navigation.navigate('ProductDetail', { productId: offer_id, from: 'video' })
    bottomSheetRef.current?.close()
  }
  const navigateToStoreProduct = () => {
    setMute(true)
    navigation.navigate('StoreDetail', { id: storeId })
    bottomSheetRef.current?.close()
  }

  const handleFavorite = async () => {
    bottomSheetRef.current?.close()
    const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
    if (!isAuth) return

    try {
      await favoriteProductMutation({ id: offer_id }).unwrap()
      setIsFavorited((prev) => !prev)
    } catch (error) {
      logError(error)
    }
  }
  // const shareReel = async () => {
  //   const options = {
  //     url: `dzbuysell://stream/${offer_id}`,
  //   }
  //   Share.open(options)
  //     .then((res) => {
  //     })
  //     .catch((err) => {
  //     })
  // }

  useEffect(() => {
    if (currentIndex !== index && videoRef.current) {
      videoRef.current.seek(0) // Reviens au début
      // setPaused(true)
    } else if (currentIndex === index) {
      setPaused(false) // Reprends la lecture
    }
  }, [currentIndex])
  const [hasError, setHasError] = useState(false)
  const handleVideoError = (error: OnVideoErrorData) => {
    if (error.error && error.error.errorCode) {
      setHasError(true)
    }
  }
  return (
    <>
      <View
        style={{
          width: windowWidth,
          height: viewHeight || hp(92),
          backgroundColor: 'black',
        }}
      >
        {!isLoading && paused && !hasError && (
          <TouchableOpacity
            style={styles.btnPaused}
            onPress={() => setPaused((prev) => !prev)}
          >
            <Ionicons
              name="play"
              style={{
                fontSize: 82,
                color: 'rgba(224, 222, 222,1)',
                borderRadius: 100,
                padding: mute ? 10 : 0,
              }}
            />
          </TouchableOpacity>
        )}
        <Video
          ignoreSilentSwitch="ignore"
          ref={videoRef}
          renderLoader={() =>
            CustomLoader({
              hasError,
            })
          }
          source={{
            uri:
              currentIndex === index
                ? `${Config.STREAMING_URL}/api/v1/video-stream/play/${offer_id}`
                : '',
            type: 'M3U8',
          }}
          onError={handleVideoError}
          onLoadStart={() =>
            CustomLoader({
              hasError,
            })
          }
          onLoad={handleLoad}
          onProgress={handleProgress}
          onReadyForDisplay={() => setLoading(false)}
          controls={false}
          controlsStyles={{
            hideDuration: true,
            hideForward: true,
            hideFullscreen: true,
            hideNavigationBarOnFullScreenMode: true,
            hideNext: true,
            hideNotificationBarOnFullScreenMode: true,
            hidePlayPause: true,
            hidePosition: true,
            hidePrevious: true,
            hideRewind: true,
            hideSeekBar: true,
            hideSettingButton: true,
          }}
          muted={isLoading || mute || currentIndex !== index}
          style={{ width: '100%', height: '100%' }}
          volume={1}
          resizeMode="cover"
          paused={currentIndex !== index || paused}
          onEnd={handleEnd}
        />
        <View style={styles.headerOption}>
          <View
            style={{
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <TouchableOpacity style={styles.headerIcon} onPress={() => exit(navigation)}>
              <ArrowLeft color={'white'} fontWeight={700} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => bottomSheetRef.current?.snapToIndex(0)}
            >
              <EllipsisVertical color={'white'} fontWeight={700} />
            </TouchableOpacity>
          </View>
        </View>
        {mute && !paused && !isLoading && (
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
            position: 'absolute',
            width: windowWidth,
            zIndex: 1,
            bottom: '10%',
            paddingHorizontal: 10,
          }}
        >
          <View>
            <View
              style={{
                width: '65%',
                gap: 8,
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ color: 'white', fontWeight: '700', fontSize: 16 }}>
                  {offerTitle}
                </Text>
                {Discount !== 0 && (
                  <View
                    style={{
                      backgroundColor: colors.cold_red,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: 'white',
                        fontSize: 12,
                        fontWeight: '700',
                      }}
                    >
                      {reduction.toFixed(0)}%
                    </Text>
                  </View>
                )}
              </View>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Text
                  style={{
                    color: 'white',
                    fontWeight: Discount !== 0 ? '600' : '700',
                    fontSize: 16,
                    textDecorationLine: Discount !== 0 ? 'line-through' : 'none',
                  }}
                >
                  {formatPrice(price)} {t('common.DA')}
                </Text>
                {Discount !== 0 && (
                  <Text style={{ color: 'white', fontWeight: '700', fontSize: 16 }}>
                    {Price} {t('common.DA')}
                  </Text>
                )}
              </View>
              {tags.length > 0 && (
                <View
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    width: '145%',
                    gap: 10,
                  }}
                >
                  {tags.map((tag, index) => (
                    <View key={index} style={{ padding: 0, borderRadius: 10 }}>
                      <Text style={styles.tagStyle}>{tag}</Text>
                    </View>
                  ))}
                </View>
              )}
              <TouchableOpacity style={styles.btnDetail} onPress={navigateToDetailProduct}>
                <Text style={{ color: 'white', fontWeight: '700' }}>
                  {t('option_reel.btn2')}
                </Text>
                <ChevronRight color={'white'} />
              </TouchableOpacity>
            </View>
            {/* <Text style={{ color: 'white', fontSize: 14, marginHorizontal: 10 }}>
            {decription}
          </Text> */}
          </View>
        </View>
        {!hasError && (
          <View
            style={{
              position: 'absolute',
              bottom: '20%',
              right: 0,
              alignItems: 'center',
              flexDirection: 'column',
            }}
          >
            <Pressable
              onPress={navigateToStoreProduct}
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: 'white',
                margin: 10,
                position: 'relative',
              }}
            >
              <Image
                source={getProfileImageUri()}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 10,
                  resizeMode: 'cover',
                }}
              />
              {isStoreVerified && (
                <BadgeCheck
                  size={hp(2.3)}
                  style={{ position: 'absolute', bottom: -10, right: 0 }}
                  fill={colors.goodGreen}
                  color={colors.white}
                />
              )}
            </Pressable>

            <View style={{ flexDirection: 'column', gap: 10, marginTop: 10 }}>
              <TouchableOpacity
                onPress={async () => await handleLike()}
                style={{ flexDirection: 'column', alignItems: 'center', zIndex: 1500 }}
              >
                {/* {!loadingMutationLike ? ( */}
                <AntDesign
                  name={like ? 'like1' : 'like2'}
                  style={{ fontSize: 25, color: like ? colors.mainColor : 'white' }}
                />

                <Text
                  style={{ flexDirection: 'column', alignItems: 'center', color: 'white' }}
                >
                  {totalLikesState}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={async () => await openModalComment()}
                style={{ flexDirection: 'column', zIndex: 1500, alignItems: 'center' }}
              >
                <Ionicons name="chatbubble-outline" color={'white'} style={{ fontSize: 25 }} />
                <Text
                  style={{ flexDirection: 'column', alignItems: 'center', color: 'white' }}
                >
                  {commentCount}
                </Text>
              </TouchableOpacity>
              {/* <TouchableOpacity
              onPress={shareReel}
              style={{ flexDirection: 'column', alignItems: 'center' }}
            >
              <Ionicons name="paper-plane-outline" color={'white'} style={{ fontSize: 25 }} />
              <Text style={{ flexDirection: 'column', alignItems: 'center', color: 'white' }}>
                {totalLikesState}
              </Text>
            </TouchableOpacity> */}
            </View>
            {/* <TouchableOpacity style={{ padding: 10 }}>
          <Feather name="more-vertical" color={'white'} style={{ fontSize: 25 }} />
        </TouchableOpacity> */}
          </View>
        )}
        {!hasError && (
          <ProgressBar
            mute={mute}
            onMuted={() => setMute((prev) => !prev)}
            progress={progress}
          />
        )}
        <TouchableOpacity
          onPress={() => setPaused((prev) => !prev)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
        />
      </View>
      <OptionReelBottomSheet
        isFavorited={isFavorited}
        handleFavorite={handleFavorite}
        navigateToStore={navigateToStoreProduct}
        navigateToProduct={navigateToDetailProduct}
        bottomSheetFlag={bottomSheetFlag}
        loadingFavorite={loadingFavoriteProduct}
        bottomSheetRef={bottomSheetRef}
      />

      {/* <FlagBottomSheet
        bottomSheetRef={bottomSheetFlag}
        // checked={checked}
        // setChecked={setChecked}
        snapPoints={['55%']}
      /> */}
    </>
  )
}

export default ReelItem

const styles = StyleSheet.create({
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.black,
  },

  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 20,
  },
  btnDetail: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 128, 128, 0.5)',
    padding: 10,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 50,
  },
  tagStyle: {
    color: 'white',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontWeight: '700',
    borderWidth: 1,
    borderColor: 'white',
  },
  headerOption: {
    flexDirection: 'row',
    position: 'absolute',
    top: hp(2),
    left: wp(5),
    right: wp(5),
    zIndex: 15555,
  },
  headerIcon: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 6,
    borderRadius: 50,
  },
  btnPaused: {
    top: windowHeight / 2.7,
    left: windowWidth / 2.5,
    position: 'absolute',
    zIndex: 5555,
    borderRadius: 10,
  },
  errorContent: {
    alignItems: 'center',
    maxWidth: '85%',
    marginLeft: '10%',
    flex: 1,
    justifyContent: 'center',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 15,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 20,
    lineHeight: 20,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mainColor,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
})
