import { StyleSheet } from 'react-native'
import colors from '@colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  OtpScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignContent: 'center',
    // paddingTop: 50,
    paddingHorizontal: 30,
  },
  headContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignContent: 'center',
    justifyContent: 'space-between',
    maxHeight: '60%',
    height: '50%',
  },

  OtpInputContainer: {
    paddingHorizontal: 20,
  },
  OtpInputInputsContainer: {},
  OtpInputPinCodeContainer: {
    borderWidth: 2,
    borderColor: colors.dividerColor,
    backgroundColor: colors.white,
    width: 35,
    height: 50,
    borderRadius: 8,
    // backgroundColor: colors.hot_red,
  },
  OtpInputPinCodeText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.Inter_Regular,
    color: colors.black,
  },
  OtpInputFocusStick: {},
  OtpInputActivePinCodeContainer: { borderColor: colors.mainColor },
  descriptionText: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    color: colors.drak,
    alignSelf: 'center',
    textAlignVertical: 'center',
    lineHeight: 24,
  },
  footContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',

    // flexWrap: 'wrap',
  },
  footText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.drak,
    // alignSelf: 'center',
    textAlignVertical: 'center',
    lineHeight: 24,
  },
  footButton: {},
  footButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Inter_SemiBold,
    textAlign: 'center',
    color: colors.mainColor,
    // alignSelf: 'center',
    textAlignVertical: 'center',
    lineHeight: 24,
  },
  timerText: {
    fontSize: 16,
    color: colors.mainColor,
    fontWeight: 'bold',
  },
})
