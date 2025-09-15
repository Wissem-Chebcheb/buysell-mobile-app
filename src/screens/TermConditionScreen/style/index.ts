import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  controlledContainer: {
    flexDirection: 'row',
    padding: 16,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  itemContainer: {
    padding: 16,
    gap: 10,
  },
  itemText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: colors.dark,
  },
  titleText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: colors.black,
  },
  conditionItemContainer: {
    gap: 10,
  },
})
