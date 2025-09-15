import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 35,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 20,
    backgroundColor: colors.backgroundColor,
  },
  iconcontent: {
    padding: 20,
    borderRadius: 50,
    backgroundColor: colors.white,
  },
})
