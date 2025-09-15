import { StyleSheet } from 'react-native'
import fonts from '@config/fonts'
import colors from '@colors'

export default StyleSheet.create({
  UploadOptionsModal: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: colors.backgroundColor,
    borderRadius: 14,
    overflow: 'hidden',
  },
  optionStyle: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 15,
    alignSelf: 'stretch',
    paddingVertical: 15,
    paddingHorizontal: 30,
  },
  optionTextStyle: {
    color: colors.drak,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'left',
    fontFamily: fonts.Inter_Medium,
  },
  optionDivider: {
    width: '100%',
    height: 2,
    backgroundColor: colors.gray,
    opacity: 0.3,
  },
  bottomButton: {
    backgroundColor: colors.backgroundColor,
    width: '100%',
    alignSelf: 'stretch',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 14,
  },
  bottomButtonText: {
    color: colors.coldBlue,
    fontSize: 17,
    // fontWeight: '600',
    textAlign: 'center',
    fontFamily: fonts.Inter_SemiBold,
  },
})
