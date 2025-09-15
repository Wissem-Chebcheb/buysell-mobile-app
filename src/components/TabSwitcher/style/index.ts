import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  tabContainer: {
    paddingTop: 16,
    flexDirection: 'row',
    backgroundColor: colors.white,
  },
  tabText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.disabled,
  },
  activeTabText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.drak,
  },
  tabItem: {
    gap: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 15,
    alignItems: 'center',
    paddingBottom: 15,
  },
  activeTabItem: {
    gap: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 15,
    paddingBottom: 15,
    alignItems: 'center',
    borderBottomColor: colors.primary,
    borderBottomWidth: 2,
  },
  notificationDot: {
    backgroundColor: colors.notificationColor,
    width: 8,
    height: 8,
    borderRadius: 5,
  },
})
