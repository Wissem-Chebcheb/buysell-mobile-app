import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: colors.backgroundColor },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.backgroundColor,
  },
  favoriteContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    gap: 10,
    rowGap: 20,
    flex: 1,
  },
  NullResultContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 10,
    rowGap: 20,
    flex: 1,
  },
  header: {
    paddingTop: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    width: '100%',
    paddingBottom: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
    color: colors.drak,
  },
  headerText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.drak,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    width: '70%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  sellersContainer: {
    width: 140,
    justifyContent: 'center',
    gap: 5,
  },
  tagsContainer: {
    width: '100%',
    backgroundColor: colors.white,
    paddingHorizontal: 13,
    paddingRight: 20,
    paddingLeft: 0,
  },
  gap20: {
    gap: 20,
  },
})
