import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  container: { backgroundColor: colors.backgroundColor, padding: 10, borderRadius: 30 },
  notificationContainer: { position: 'absolute', top: -8, right: -14 },
  notificationContainerEmpty: { position: 'absolute', top: -3, right: 0 },

  notificationDot: {
    backgroundColor: colors.notificationColor,
    width: 8,
    height: 8,
    borderRadius: 5,
  },
  notificationBadge: {
    backgroundColor: colors.notificationColor,
    justifyContent: 'center',
    alignItems: 'center',
    width: 12,
    height: 12,
    borderRadius: 99,
  },
  containerIcon: { flexDirection: 'row', alignItems: 'center' },
})
