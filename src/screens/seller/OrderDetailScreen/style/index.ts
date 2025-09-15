import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    padding: 16,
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
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#F0F0F0',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
  },
  connectButton: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.white,
    fontFamily: 'Inter-Bold',
  },

  cancelButton: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.notificationColor,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.notificationColor,
    fontFamily: 'Inter-Bold',
  },
  buttonsContainer: {
    backgroundColor: colors.white,
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 5,
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    justifyContent: 'space-between',
  },
  trackingContainer: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderColor: colors.tagBorders,
    borderRadius: 8,
    borderWidth: 1,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    justifyContent: 'space-between',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusContainer: {
    flex: 1,
    padding: 16,
    gap: 10,
  },
})
