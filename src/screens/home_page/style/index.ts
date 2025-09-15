import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  cardImg: {
    flex: 1,
    minWidth: 140,
    borderTopRightRadius: 6,
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
  },
  productSection: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: 10,
  },
})
