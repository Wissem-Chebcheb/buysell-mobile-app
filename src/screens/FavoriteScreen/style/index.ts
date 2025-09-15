import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    justifyContent: 'center',

    backgroundColor: colors.backgroundColor,
  },
  favoriteContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',

    flexWrap: 'wrap',
    gap: 10,
    rowGap: 20,
  },
  header: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    width: '100%',
    minHeight: '10%',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.drak,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingTop: 30,
  },
  p10: {
    paddingHorizontal: 10,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
