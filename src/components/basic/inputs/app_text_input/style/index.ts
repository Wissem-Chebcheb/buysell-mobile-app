import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet, Platform } from 'react-native'

let height
const getHeight = (multiline?: boolean) => {
  if (Platform.OS == 'ios') {
    if (multiline) {
      return 120
    }
    return 55
  }
  return 'auto'
}
export default (multiline?: boolean, editable?: boolean) => {
  if (Platform.OS == 'ios') {
    height = multiline ? 120 : 55
  } else {
    height = 'auto'
  }
  return StyleSheet.create({
    wrapper: {
      flexDirection: 'column',
      alignSelf: 'stretch',
      gap: 5,
      overflow: 'hidden',
    },

    AppTextInput: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'stretch',
      borderRadius: 8,
      borderStyle: 'solid',
      borderWidth: 1.5,
      justifyContent: 'flex-start',
      textAlignVertical: 'top',
      height: getHeight(multiline),
      paddingHorizontal: 5,
      backgroundColor: editable ? colors.white : colors.tagBorders,
    },
    iconContainer: {
      paddingLeft: 6,
      paddingRight: 3,
    },
    rightIconContainer: {
      paddingLeft: 6,
      paddingRight: 3,
    },
    TextInput: {
      flexGrow: 1,
      height: '100%',
      fontSize: 14,

      overflow: 'hidden',
      maxWidth: '90%',
      fontFamily: fonts.Inter_Regular,
    },
    errorStyle: { fontSize: 14, fontFamily: fonts.Inter_Regular, color: 'red' },
  })
}
