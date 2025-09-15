import { Platform, StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  nextBtnContainer: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  modalContainer: {
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: Platform.OS === 'ios' ? 'auto' : '100%',
    width: '100%',
    paddingBottom: 30,
    opacity: 0.96,
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    flexGrow: 1,
    paddingVertical: 20,
    backgroundColor: colors.backgroundColor,
    flexDirection: 'column',
  },
  scrollContainerContent: {
    flexGrow: 1,
  },
  MainContainer: {
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    height: '100%',
  },

  progressBarContainer: {
    gap: 15,
    width: '100%',

    paddingHorizontal: 30,
    paddingVertical: 20,

    zIndex: 5,
  },
  progressBarStyle: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#D9D9D9',
  },
  progressBarFillStyle: {},

  nextButton: {
    backgroundColor: colors.mainColor,
    width: '100%',
    alignSelf: 'flex-end',
  },
  nextButtonText: {
    color: colors.white,
  },
})
