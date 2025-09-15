import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  badgesContainer: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: -20,
    right: 16,
    zIndex: 999,
  },
  badge: {
    backgroundColor: colors.white,
    borderRadius: 999,
    borderColor: colors.tagBorders,
    padding: 7,
    borderWidth: 1,
  },
})
