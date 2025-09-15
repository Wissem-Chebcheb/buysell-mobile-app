import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  buttonText: {
    color: colors.goodBlack,
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.8,
  },
  button: {
    maxHeight: 55,
    height: 55,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1.5,
    borderColor: colors.dividerColor,
    borderStyle: 'solid',
    gap: 15,
    paddingHorizontal: 12,
  },
})
