import { View } from 'react-native'
import styles from './style/index'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Ionicons from 'react-native-vector-icons/Ionicons'
import colors from '@config/colors'

interface UploadOptionsModalProps {
  onFilePress?: () => void
  onGalleryPress?: () => void
  onRecordingPress?: () => void
  onCameraPress?: () => void
  noFile?: boolean
  noCancel?: boolean
  close?: () => void
  isOffre?: boolean
  productHasVideo?: boolean
  typeVisual: string | false
}
export default function UploadOptionsModal({
  onFilePress,
  onGalleryPress,
  onCameraPress,
  noFile = false,
  noCancel = false,
  close,
  isOffre,
  onRecordingPress,
  productHasVideo,
  typeVisual,
}: Readonly<UploadOptionsModalProps>) {
  return (
    <View style={styles.UploadOptionsModal}>
      <View style={styles.optionsContainer}>
        {typeVisual === 'image' && (
          <AppButton
            onPress={onCameraPress}
            style={styles.optionStyle}
            textStyle={styles.optionTextStyle}
            text={t('common.Take_a_photo')}
            icon={<Ionicons name="camera-outline" size={25} color={colors.primary} />}
          />
        )}
        {isOffre && !productHasVideo && typeVisual === 'video' && (
          <AppButton
            onPress={onRecordingPress}
            style={styles.optionStyle}
            textStyle={styles.optionTextStyle}
            text={t('common.Take_a_video')}
            icon={<Ionicons name="videocam-outline" size={25} color={colors.primary} />}
          />
        )}
        <View style={styles.optionDivider} />
        <AppButton
          onPress={onGalleryPress}
          text={t('common.Gallery')}
          style={styles.optionStyle}
          textStyle={styles.optionTextStyle}
          icon={<Ionicons name="image-outline" size={24} color={colors.primary} />}
        />
        {!noFile && (
          <>
            <View style={styles.optionDivider} />
            <AppButton
              onPress={onFilePress}
              text={t('common.Files')}
              style={styles.optionStyle}
              textStyle={styles.optionTextStyle}
              icon={<AntDesign name="filetext1" size={22} color={colors.coldBlue} />}
            />
          </>
        )}
      </View>
      {!noCancel && (
        <AppButton
          onPress={close}
          text={t('Cancel')}
          style={styles.bottomButton}
          textStyle={styles.bottomButtonText}
        />
      )}
    </View>
  )
}
