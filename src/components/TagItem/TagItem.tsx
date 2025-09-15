import Body from '@components/Text/Body'
import colors from '@config/colors'
import { X } from 'lucide-react-native'
import { Pressable, View } from 'react-native'
import styles from './style'
import { TagItemProps } from '@Types/global.types'
import { useState } from 'react'
import { ActivityIndicator } from 'react-native-paper'

const TagItem = ({ value, removeTag, tags, index, tagStyle }: TagItemProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const handlePress = () => {
    setLoading(true)
    setTimeout(() => {
      removeTag(tags, index)
      setLoading(false)
    }, 500)
  }
  return (
    <View style={{ ...styles.tagContainer, ...tagStyle }}>
      <Body.B12 text={value} color={colors.purpleColor} fontWeight={'SemiBold'} />
      <Pressable onPress={handlePress}>
        {loading ? (
          <ActivityIndicator size={15} color={colors.purpleColor} />
        ) : (
          <X color={colors.purpleColor} size={15} />
        )}
      </Pressable>
    </View>
  )
}

export default TagItem
