import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  infoBox: {
    width: 160,
    padding: 16,
    backgroundColor: colors.white,
    gap: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.tagBorders,
  },
  ratingTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
})
