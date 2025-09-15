import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  EnterpriseRegistrationScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    justifyContent: 'space-between',
    position: 'relative',
    paddingBottom: 40,
    backgroundColor: colors.backgroundColor,
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    paddingTop: 20,
    paddingHorizontal: 30,
  },
  enterpriseTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 5,
    alignSelf: 'stretch',
  },
  enterpriseTextTip: {
    fontSize: 12,
    color: colors.inputPlaceHolder,
    fontWeight: '600',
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
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.dark,
    opacity: 0.6,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: fonts.Inter_Medium,
  },
  nextButton: {
    backgroundColor: colors.mainColor,
    width: '100%',
    alignSelf: 'flex-end',
  },
  nextButtonText: {
    color: colors.white,
  },
})
