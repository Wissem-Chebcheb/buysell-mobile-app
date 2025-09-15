import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  header: {
    paddingTop: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999999999,
  },
})
