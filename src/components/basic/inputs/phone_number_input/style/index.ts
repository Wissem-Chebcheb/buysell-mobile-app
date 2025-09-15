import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'stretch',
    gap: 5,
    overflow: 'hidden',
  },

  AppTextInput: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: 8,
    // padding: 5,
    borderStyle: 'solid',
    height: 52,
    borderWidth: 0.7,
    maxHeight: 55,
    paddingHorizontal: 5,
    backgroundColor: colors.white,
  },

  TextInput: {
    flexGrow: 1,
    height: '100%',
    fontSize: 14,
    paddingLeft: 10,
    overflow: 'hidden',
    lineHeight: 17,
    maxWidth: '80%',
    fontFamily: fonts.Inter_Medium,
  },
  countryCode: {
    fontSize: 14,
    lineHeight: 17,
    paddingHorizontal: 10,
    fontFamily: fonts.Inter_Regular,
    // height: '100%',
  },
  errorStyle: {
    fontSize: 14,
    fontFamily: fonts.Inter_Regular,
    color: 'red',
  },
})
