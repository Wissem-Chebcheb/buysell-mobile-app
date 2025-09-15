import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 6,
    gap: 20,
  },
  notificationContent: {
    flex: 1,
    width: '60%',
    flexDirection: 'column',
    alignSelf: 'center',
    // justifyContent: 'flex-start',
    // alignItems: 'flex-start',
  },
  cmdContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.tagBorders,
    backgroundColor: colors.primary,
    borderRadius: 50,
    width: 34,
    height: 34,
  },
  notifContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.tagBorders,
    borderRadius: 50,
    width: 34,
    height: 34,
  },

  msgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.tagBorders,
    backgroundColor: '#FF8900',
    borderRadius: 50,
    width: 34,
    height: 34,
  },
  srvContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.tagBorders,
    backgroundColor: colors.purpleColor,
    borderRadius: 50,
    width: 34,
    height: 34,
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
    fontSize: 12,
    lineHeight: 20,
    fontFamily: 'Inter-Regular',
    color: colors.disabled,
  },

  notificationContainer: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  notificationDot: {
    backgroundColor: colors.notificationColor,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  textRight: {
    textAlign: 'right',
  },
})
