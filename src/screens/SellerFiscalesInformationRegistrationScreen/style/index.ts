import colors from '@config/colors'
import fonts from '@config/fonts'
import { DimHeight } from '@utils/constants'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  EnterpriseFiscalesRegistration: {
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: DimHeight * 0.65,
    width: '100%',
    flexGrow: 1,

    justifyContent: 'space-between',
  },
  scrollContainer: {
    paddingHorizontal: '5%',
    paddingBottom: 20,
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    paddingTop: 10,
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
  nextButton: {
    backgroundColor: colors.mainColor,
    width: '100%',
    alignSelf: 'flex-end',
  },
  nextButtonText: {
    color: colors.white,
  },
  footerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
  },
  UploadButton: {
    maxHeight: 55,
    height: 55,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1.5,
    borderColor: colors.dividerColor,
    borderStyle: 'dashed',
    gap: 15,
    paddingHorizontal: 12,
  },
  UploadButtonText: {
    // color: colors.inputPlaceHolder,
    fontSize: 14,
    fontFamily: fonts.Inter_Medium,
    fontWeight: '500',
  },
  footerText: {
    fontSize: 12,
    color: colors.inputPlaceHolder,
    fontWeight: '400',
    lineHeight: 20,
  },
  RCMultipleInputs: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 5,
    alignSelf: 'stretch',
    width: '100%',
    overflow: 'hidden',
  },
  RCInputRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: 5,
    borderRadius: 8,
    borderStyle: 'solid',
    borderWidth: 1.5,
    maxHeight: 55,
    height: 55,
    paddingHorizontal: 5,
    borderColor: colors.inputPlaceHolder,
  },
  RCInput: {
    borderWidth: 0,
    backgroundColor: colors.white,
  },
  skipButton: {
    backgroundColor: colors.mainColor,
  },
  documentListContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    width: '100%',
  },
  modalContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
