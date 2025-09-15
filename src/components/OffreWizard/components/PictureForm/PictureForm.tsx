import Body from '@components/Text/Body'
import colors from '@config/colors'
import { Lightbulb, Plus, Trash2 } from 'lucide-react-native'
import { TouchableOpacity, View, Image, Text, ActivityIndicator, Linking } from 'react-native'
import styles from './style'
import { Asset } from 'react-native-image-picker'
import { PictureFormProps } from '@Types/global.types'
import Config from 'react-native-config'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { t } from 'i18next'
import DisplayVideo from '../DisplayVideo'
import FileViewer from 'react-native-file-viewer'
import { requestAllPermissions } from '@services/permissionsRequests'
import Toast from 'react-native-toast-message'
import { logError } from '@utils/firebase'
interface ImageViewProps {
  isDeleted?: number
  setThumbIndex: (value: number) => void
  index: number
  value: Asset
  thumbIndex: number
  removeImage: (index: number) => void
  removeImageLoading?: boolean
  setIsDeleted: Dispatch<SetStateAction<number | undefined>>
}
const ImageView = ({
  index,
  value,
  thumbIndex,
  setThumbIndex,
  isDeleted,
  removeImage,
  removeImageLoading,
  setIsDeleted,
}: ImageViewProps) => (
  <View key={index} style={styles.photoContainer}>
    <Image
      src={value?.id ? `${Config.BASE_URL}/${value?.path}` : value?.uri}
      style={styles.img}
    />
    {thumbIndex !== index && (
      <TouchableOpacity style={styles.addThumbImg} onPress={() => setThumbIndex(index)}>
        <Body.B10
          text={t('seller_offers.as_thumbnail')}
          color={colors.white}
          fontWeight={'Bold'}
        />
      </TouchableOpacity>
    )}
    <ButtonDelete
      isDeleted={isDeleted}
      removeImage={removeImage}
      removeImageLoading={removeImageLoading}
      setIsDeleted={setIsDeleted}
      index={index}
      thumbIndex={thumbIndex}
      value={value}
    />
  </View>
)

const ButtonDelete = ({
  index,
  thumbIndex,
  value,
  removeImageLoading,
  isDeleted,
  setIsDeleted,
  removeImage,
}: {
  value: Asset
  index: number
  thumbIndex: number
  removeImageLoading?: boolean
  isDeleted: any
  setIsDeleted: any
  removeImage: any
}) => (
  <View style={styles.thumbIndex}>
    <MiniatureItem index={index} thumbIndex={thumbIndex} value={value} />
    <TouchableOpacity
      style={styles.removeIconContainer}
      onPress={async () => {
        setIsDeleted(index)
        await removeImage(index)
      }}
    >
      {removeImageLoading && isDeleted === index ? (
        <ActivityIndicator size={20} color={colors.disabled} />
      ) : (
        <Trash2 color={colors.drak} size={20} />
      )}
    </TouchableOpacity>
  </View>
)
const MiniatureItem = ({
  index,
  thumbIndex,
  value,
}: {
  value: Asset
  index: number
  thumbIndex: number
}) => {
  if (index == thumbIndex) {
    return (
      <View style={styles.thumbIconContainer}>
        <Body.B10 color={colors.drak} text={'Miniature'} />
      </View>
    )
  }
  return <View />
}

const PictureForm = ({
  bottomSheetRef,
  assets,
  thumbIndex,
  setThumbIndex,
  setOpen,
  removeImage,
  removeImageLoading,
  handleImages,
  loadingNext,
  onPrevious,
  selectCamera,
  video,
  removeVideo,
  productHasVideo,
  offerId,
  isProcessing,
  removeLoadingVideo,
}: PictureFormProps) => {
  const [isDeleted, setIsDeleted] = useState<number>()
  const ListImages = () => {
    return assets?.map((value: Asset, index: number) => (
      <ImageView
        removeImage={removeImage}
        removeImageLoading={removeImageLoading}
        setIsDeleted={setIsDeleted}
        isDeleted={isDeleted}
        setThumbIndex={setThumbIndex}
        thumbIndex={thumbIndex}
        key={index}
        index={index}
        value={value}
      />
    ))
  }
  useEffect(() => {
    requestAllPermissions()
  }, [])
  const openVideo = async () => {
    if (video?.id) {
      const videoUrl = `${Config.STREAMING_URL}/api/v1/video-stream/play/${offerId}`
      const supported = await Linking.canOpenURL(videoUrl)
      if (supported) {
        await Linking.openURL(videoUrl)
      } else {
        Toast.show({
          text1: 'Attention',
          text2: 'Error opening video',
          type: 'error',
          visibilityTime: 4000,
        })
      }
      return
    }
    FileViewer.open(video?.uri).catch((error) => {
      logError(error)
      Toast.show({
        text1: 'Attention',
        text2: 'Error opening video',
        type: 'error',
        visibilityTime: 4000,
      })
    })
  }
  return (
    <View style={styles.pictureFormContainer}>
      <View style={styles.pictureFormContent}>
        <View style={styles.listContainer}>
          <Body.B12 color={colors.goodBlack} text={`Photo: ${assets?.length}/10`} />
          <View style={styles.assetsContainer}>
            {video?.uri && !video?.id && (
              <DisplayVideo
                removeLoading={removeLoadingVideo}
                openVideo={openVideo}
                removeVideo={removeVideo}
                uri={video.uri}
              />
            )}
            {video?.id && (
              <DisplayVideo
                videoOffre={true}
                openVideo={openVideo}
                removeVideo={removeVideo}
                removeLoading={removeLoadingVideo}
                uri={`${Config.STREAMING_URL}/api/v1/video-stream/play/${offerId}`}
              />
            )}
            <ListImages />

            {assets?.length < 10 && (
              <TouchableOpacity
                onPress={() => setOpen('image')}
                style={styles.addPhotoContainer}
              >
                <Plus size={32} color={colors.drak} />
                <Body.B14 text={t('stream.add_images')} color={colors.drak} />
              </TouchableOpacity>
            )}
            {!video?.uri && !video?.id && (
              <TouchableOpacity
                onPress={() => setOpen('video')}
                style={styles.addPhotoContainer}
              >
                <Plus size={32} color={colors.drak} />
                <Body.B14 text={t('stream.add_video')} color={colors.drak} />
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={styles.tipContainer}>
          <Lightbulb color={'#FF8900'} />
          <Text style={styles.tipText}>
            {t('stream.desc_add_visuals')}
            <TouchableOpacity
              style={{ height: 14 }}
              onPress={() => bottomSheetRef.current?.snapToIndex(0)}
            >
              <Text style={styles.linkText}>{t('hint.see_how')}</Text>
            </TouchableOpacity>
          </Text>
        </View>
        <View style={{ marginTop: 10 }}>
          <PrimaryButton
            loading={loadingNext}
            onPress={handleImages}
            text={t('common.next')}
          />
          <PrimaryButton
            style={{
              marginTop: 20,
              backgroundColor: 'white',
              borderColor: colors.mainColor,
              borderWidth: 1,
            }}
            textStyle={{ color: colors.mainColor }}
            onPress={onPrevious}
            text={t('common.back')}
          />
        </View>
      </View>
    </View>
  )
}

export default PictureForm
