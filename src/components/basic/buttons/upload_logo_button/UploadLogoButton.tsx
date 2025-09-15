import React, { useState } from 'react'
import { View, Image } from 'react-native'
import styles from './style/index'
import AppButton from '../app_button'
import colors from '@config/colors'
import Ionicons from 'react-native-vector-icons/Ionicons'
import AppText from '@components/basic/app_text'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'
import { wp } from '@utils/constants'

interface UploadLogoButtonProps {
  onPress?: () => void
  image?: any
  removeImage?: () => void
}

export default function UploadLogoButton({
  onPress,
  image,
  removeImage,
}: Readonly<UploadLogoButtonProps>) {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {image ? (
        <View>
          <View
            style={{ borderWidth: 1, borderStyle: 'solid', borderColor: colors.tagBorders }}
          >
            <Image
              source={{
                uri: `${image.uri}`,
              }}
              style={styles.UploadedLogo}
              onLoadEnd={() => {
                setLoading(false)
              }}
            />
            {loading && (
              <View
                style={{
                  position: 'absolute',
                  top: '0%',
                  marginLeft: wp(40) - 65,
                  opacity: 0.7,
                }}
              >
                <SkeletonPlaceholder backgroundColor={colors.dividerColor}>
                  <View
                    style={{
                      width: 130,
                      height: 130,
                      borderRadius: 150,
                    }}
                  />
                </SkeletonPlaceholder>
              </View>
            )}
            <Ionicons
              name="close-circle"
              size={30}
              color={colors.notificationColor}
              onPress={removeImage}
              style={{
                position: 'absolute',
                top: -2,
                right: 90,
              }}
            />
          </View>
        </View>
      ) : (
        <AppButton onPress={onPress} style={styles.UploadLogoButton}>
          <View style={styles.UploadLogoContent}>
            <Ionicons name="add-circle" size={30} color={colors.gray} />
            <AppText text={'Logo'} style={styles.UploadLogoText} />
          </View>
        </AppButton>
      )}
    </>
  )
}
