import colors from '@config/colors'
import { Platform, StyleSheet } from 'react-native'

export default StyleSheet.create({
  qtyBtnMin: {
    backgroundColor: colors.tagBorders,
    borderRadius: 50,
    padding: 1,
  },
  qtyBtnPlus: {
    backgroundColor: colors.primary,
    borderRadius: 50,
    padding: 1,
  },
  qtyContainer: {
    maxHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: Platform.OS == 'ios' ? 15 : 3,
  },
  input: {
    textAlign: 'center',
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: colors.drak,
  },
})
