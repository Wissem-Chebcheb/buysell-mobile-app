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
  companyContainer: {
    flex: 3,
    padding: 14,
    rowGap: 16,
    backgroundColor: colors.white,
  },
  personalContainer: {
    flex: 2,
    padding: 14,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  img: {
    width: 26,
    height: 26,
    borderRadius: 15,
  },
})
