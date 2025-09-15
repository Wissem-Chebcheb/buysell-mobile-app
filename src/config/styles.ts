import { StyleSheet } from 'react-native'

const defaultStyle = (
  fontSize: number,
  fontFamily: string,
  fontWeight: string,
  lineHeight: number,
  textAlign: 'left' | 'right' | 'auto' | 'center' | 'justify' | undefined,
  color: string
) =>
  StyleSheet.create({
    text: {
      fontSize: fontSize,
      color: color,
      lineHeight: lineHeight,
      fontFamily: `${fontFamily}-${fontWeight}`,
      textAlign: textAlign,
    },
  })

export { defaultStyle }
