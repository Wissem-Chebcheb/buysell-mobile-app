import React from 'react'
import { Modal, View, TouchableOpacity } from 'react-native'
import ImageViewer from 'react-native-image-zoom-viewer'

import { X } from 'lucide-react-native'
import colors from '@config/colors'
import { MediaType } from '@Types/global.types'
import { hp } from '@utils/constants'

interface CustomImageModalProps {
  isVisible: boolean
  imageIndex: number
  onclose: () => void
  onImageIndexChange: (inedx: number) => void
  images: MediaType[]
}

const CustomImageModal: React.FC<CustomImageModalProps> = ({
  isVisible,
  imageIndex,
  images,
  onclose,
  onImageIndexChange,
}) => {
  return (
    <Modal visible={isVisible} transparent={true} onDismiss={onclose} onRequestClose={onclose}>
      <ImageViewer
        onChange={(index) => onImageIndexChange(index)}
        index={imageIndex}
        renderHeader={() => (
          <View style={{ position: 'relative' }}>
            <View style={{ position: 'absolute', top: hp(3.5), right: 20, zIndex: 100 }}>
              <TouchableOpacity
                style={{
                  padding: 10,
                  borderRadius: 100,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                }}
                onPress={onclose}
              >
                <X size={22} color={colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        backgroundColor="rgba(0, 0, 0, 0.5)"
        imageUrls={images.map((i) => ({ url: i?.uri }))}
        onCancel={onclose}
        enableImageZoom
      />
    </Modal>
  )
}

export default CustomImageModal
