import { DimensionValue, View, ViewStyle } from 'react-native'
import styles from './style/index'
import colors from '@config/colors'

interface BorderSeparatorProps {
  borderColor?: string
  borderWidth?: number
  height?: DimensionValue
  style?: ViewStyle
}
export default function BorderSeparator({
  borderColor = colors.borders,
  borderWidth = 1,
  height = '100%',
  style,
}: Readonly<BorderSeparatorProps>) {
  return (
    <View
      style={[
        styles.BorderSeparator,
        { borderColor: borderColor, borderWidth: borderWidth, height: height },
        style,
      ]}
    />
  )
}
