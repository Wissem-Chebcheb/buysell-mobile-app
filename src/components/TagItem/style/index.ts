import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  tagContainer: {
    flexDirection: 'row',
    borderColor: colors.purpleColor,
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
})
