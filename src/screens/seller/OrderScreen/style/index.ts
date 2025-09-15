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
    backgroundColor: colors.backgroundColor,
    paddingHorizontal: 5,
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
  header: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    width: '100%',
    minHeight: '10%',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.drak,
  },
  actionsContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
  },
  dropdownCustomButtonStyle: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '100%',
    height: 45,
    maxHeight: 45,
  },
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.goodBlack,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    fontFamily: fonts.Inter_Regular,
  },
  filterBottomContainer: {
    paddingHorizontal: 20,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 20,
  },
  customerSection: {
    flexDirection: 'column',
  },
  ordersSection: {
    flexDirection: 'column',
    gap: 10,
  },
  customerheader: {
    marginLeft: 10,
    fontWeight: '700',
    padding: 10,
  },
})
