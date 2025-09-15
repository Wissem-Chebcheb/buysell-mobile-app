import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import AppButton from '../app_button'
import colors from '@config/colors'
import { t } from 'i18next'

interface UploadCoverButtonProps {
  onPress?: () => void
  image?: any
  removeImage?: () => void
}

const UploadCoverButton: React.FC<UploadCoverButtonProps> = ({
  onPress,
  removeImage,
  image,
}) => {
  const [loading, setLoading] = React.useState(true)
  return (
    <View style={[styles.coverContainer, image ? {} : { backgroundColor: colors.white }]}>
      {image ? (
        <View style={{ width: '100%', position: 'relative' }}>
          {!loading && (
            <Ionicons
              name="close-circle"
              size={30}
              color={colors.notificationColor}
              onPress={removeImage}
              style={{
                position: 'absolute',
                top: -17,
                right: -15,
              }}
            />
          )}
          <Image
            onLoadEnd={() => {
              setLoading(false)
            }}
            source={{ uri: `${image.uri}` }}
            style={styles.coverImage}
          />
        </View>
      ) : (
        <AppButton onPress={onPress}>
          <View style={styles.coverPlaceholder}>
            <Ionicons onPress={removeImage} name="camera-outline" size={30} color="#888" />
            <Text style={styles.coverText}>{t('particular.add_cover')}</Text>
          </View>
        </AppButton>
      )}
    </View>
  )
}

export default UploadCoverButton

const styles = StyleSheet.create({
  coverContainer: {
    width: '100%',
    height: 150,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: colors.inputPlaceHolder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderRadius: 10,
  },
  coverImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    zIndex: -1,
  },
  coverPlaceholder: {
    alignItems: 'center',
  },
  coverText: {
    color: '#888',
    marginTop: 8,
  },
})
