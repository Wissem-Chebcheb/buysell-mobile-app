import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  messageCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    width: '100%',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 6,
  },
  messageContainer: {
    width: '65%',
    flexDirection: 'column',
    alignSelf: 'center',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  logoContainer: {
    borderWidth: 1,
    borderColor: colors.drak,
    borderRadius: 50,
    maxHeight: 50,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 50,
  },
  titleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.headerText,
    alignItems: 'flex-start',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter-Regular',
    color: colors.drak,
  },
  messageTextSeen: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter-Regular',
    color: colors.disabled,
  },
  timeText: {
    fontSize: 10,
    lineHeight: 16,
    fontFamily: 'Inter-Regular',
    color: colors.disabled,
  },

  notificationContainer: {
    position: 'absolute',
    top: -3,
    right: 0,
  },
  notificationDot: {
    backgroundColor: colors.notificationColor,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
})
