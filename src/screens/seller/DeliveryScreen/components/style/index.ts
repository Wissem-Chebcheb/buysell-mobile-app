import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  addButton: {
    marginTop: 10,
    width: '90%',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.primary,
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borders,
    justifyContent: 'space-between',
  },
})
