import { StyleSheet } from 'react-native'
import fonts from '@config/fonts'
import colors from '@colors'

export default StyleSheet.create({
  dropdownErrorStyle: {
    backgroundColor: colors.white,
    borderColor: colors.notificationColor,
    width: '100%',
    borderRadius: 8,
    height: 70,
    maxHeight: 55,
    borderWidth: 1,
  },
  dropdownButtonStyle: {
    backgroundColor: colors.white,
    borderColor: colors.goodDark,
    width: '100%',
    borderRadius: 8,
    height: 70,
    maxHeight: 55,
    borderWidth: 0.7,
  },
  dropdownButtonTextStyle: {
    justifyContent: 'flex-start',
    color: colors.goodDark,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Inter_Regular,
  },
  dropdownViewStyle: {
    borderRadius: 8,
  },
  dropdownRowStyle: {
    padding: 10,
    backgroundColor: colors.white,
    textAlign: 'left',
    borderColor: '#F2F2F2',
    flex: 1,
  },
  dropdownRowTextStyle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'left',
    color: colors.goodDark,
  },
  dropdownSelectedRowStyle: {},
  dropdownSelectedRowTextStyle: {},
  dropdownSearchInputStyle: {},
  dropdownSearchInputTxtStyle: {},
})
