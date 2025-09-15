import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  styledView: {
    width: 14,
    height: 14,
    position: 'absolute',
    right: -5,
    top: -9,
    zIndex: 1,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.notificationColor,
  },
})
