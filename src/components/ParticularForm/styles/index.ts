import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    paddingHorizontal: 30,
    marginTop: 80,
  },
  particularTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 5,
    alignSelf: 'stretch',
  },
  particularTextTip: {
    fontSize: 12,
    color: colors.inputPlaceHolder,
    fontWeight: '600',
  },
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.dark,
    opacity: 0.6,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Inter_Medium,
  },
  dropdownCustomButtonStyle: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '100%',
    height: 55,
    maxHeight: 55,
  },
})
