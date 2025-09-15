import colors from '@config/colors'
import { dir } from 'i18next'
import { StyleSheet } from 'react-native'

const direction = dir()

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: 5,
  },
  container: {
    flex: 1,
    width: '100%',
    gap: 12,
  },
  header: {
    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
})
