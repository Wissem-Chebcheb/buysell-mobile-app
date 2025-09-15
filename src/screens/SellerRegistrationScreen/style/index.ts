import { StyleSheet } from 'react-native'
import colors from '@colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  EnterpriseRegistrationScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    justifyContent: 'space-between',
    position: 'relative',
    paddingBottom: 50,
  },
  progressBarContainer: {
    gap: 15,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 5,
    backgroundColor: colors.white,
    paddingHorizontal: 30,
    paddingVertical: 20,
    elevation: 2,
  },
  progressBarStyle: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9D9D9',
  },
  progressBarFillStyle: {
    // height: 8,
    // borderRadius: 4,
    // backgroundColor: Colors.goodGreen,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 0,
    marginHorizontal: 30,
    textAlign: 'center',
    color: colors.dark,
    alignSelf: 'center',
    width: '100%',
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    paddingTop: 120,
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
    color: colors.goodBlack,
    fontSize: 16,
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
