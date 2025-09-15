import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    padding: 16,
    gap: 15,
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
  fastContactContainer: {
    padding: 16,
    backgroundColor: colors.white,
    borderRadius: 8,
    gap: 10,
  },
  button: {
    borderColor: colors.primary,
    borderWidth: 1,
  },
  buttonText: {
    color: colors.primary,
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    lineHeight: 20,
  },
  textIcon: {
    flexDirection: 'row',
    gap: 10,
  },
  gap30: {
    gap: 30,
  },
  gap15: {
    gap: 15,
  },
})
