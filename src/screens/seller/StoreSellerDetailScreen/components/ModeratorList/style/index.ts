import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    padding: 16,
    backgroundColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemContainer: {
    padding: 16,
    backgroundColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  spacing: {
    marginBottom: 1,
  },
})
