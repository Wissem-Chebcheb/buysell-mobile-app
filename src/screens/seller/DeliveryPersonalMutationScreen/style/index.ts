import colors from '@config/colors'
import fonts from '@config/fonts'
import { dir } from 'i18next'
import { StyleSheet } from 'react-native'

const direction = dir()

export default StyleSheet.create({
  DeliveyMutationScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    justifyContent: 'space-between',
    position: 'relative',
    paddingBottom: 20,
    backgroundColor: colors.white,
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  inputTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 5,
    alignSelf: 'stretch',
  },
  inputText: {
    fontSize: 14,
    color: colors.goodDark,
    fontWeight: '600',
    fontFamily: fonts.Inter_Regular,
  },
  dropdownCustomButtonStyle: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '90%',
    minHeight: 55,
  },
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.inputPlaceHolder,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Inter_Regular,
  },
  saveButton: {
    alignSelf: 'center',
    width: '85%',
    borderWidth: 1,
    backgroundColor: colors.mainColor,
    borderRadius: 10,
    marginTop: 20,
    borderColor: colors.mainColor,
    paddingVertical: 15,
  },
  deleteButton: {
    alignSelf: 'center',
    width: '85%',
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 20,
    borderColor: colors.eliminatedRed,
    paddingVertical: 15,
    marginBottom: -5,
  },
  saveButtonDisabled: {
    alignSelf: 'center',
    width: '85%',
    borderColor: colors.inputPlaceHolder,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 20,
    paddingVertical: 15,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: fonts.Inter_Medium,
  },
  saveButtonTextDisabled: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: fonts.Inter_Medium,
  },
  switchContainer: {
    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
})
