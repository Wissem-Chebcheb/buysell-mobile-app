import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: colors.backgroundColor,
    padding: 5,
    gap: 10,
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  notificationContainer: {
    position: 'absolute',
    top: -3,
    right: 0,
  },

  notificationDot: {
    backgroundColor: colors.notificationColor,
    width: 8,
    height: 8,
    borderRadius: 5,
  },
  searchInputContainer: {
    width: '100%',
    height: 52,
    borderRadius: 20,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
    borderWidth: 0,
  },
  searchInput: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '400',
    color: colors.headerText,
    fontFamily: fonts.Inter_Regular,
  },
})
