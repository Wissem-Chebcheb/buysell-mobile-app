import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    alignItems: 'center',
    width: '100%',
    height: '100%',
    paddingTop: 20,
    paddingBottom: 10,
  },
  cardWrapper: {
    width: '48%',
  },
})
