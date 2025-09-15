import { StyleSheet } from 'react-native'
import colors from '@config/colors'

const segmentedStyle = (color: string, textSize: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: 8,
      borderColor: colors.tagBorders,
      borderWidth: 1,
      padding: 5,
    },
    option: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 7,
    },
    selectedOption: {
      backgroundColor: color,
      borderRadius: 8,
    },
    optionText: {
      color: colors.disabled,
      fontSize: textSize,
      fontWeight: '700',
      fontFamily: 'Inter',
    },
    selectedOptionText: {
      color: colors.white,
    },
  })

export default segmentedStyle
