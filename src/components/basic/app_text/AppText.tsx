/* eslint-disable @typescript-eslint/no-explicit-any */
import colors from '@config/colors'
import { defaultStyle } from '@config/styles'
import { Text, TextStyle, TextProps } from 'react-native'

export interface AppTextProps {
  style?: TextStyle | TextStyle[]
  text: string | number
  other?: TextProps
  fontSize?: number
  color?: string
  lineHeight?: number
  fontFamily?: string
  fontWeight?: string
  textAlign?: 'left' | 'right' | 'auto' | 'center' | 'justify'
  numberOfLines?: number
  onLayout?: any
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip'
}
const AppText = ({
  style,
  text,
  color = colors.drak,
  fontSize = 16,
  lineHeight = 20,
  fontFamily = 'Inter',
  fontWeight = 'Regular',
  textAlign = 'auto',
  numberOfLines,
  ellipsizeMode = 'tail',
  ...other
}: AppTextProps) => {
  const styles = defaultStyle(fontSize, fontFamily, fontWeight, lineHeight, textAlign, color)
  return (
    <Text {...other} style={[styles.text, style]} numberOfLines={numberOfLines}>
      {text}
    </Text>
  )
}

export default AppText
