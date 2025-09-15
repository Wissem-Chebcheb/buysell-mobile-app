import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  categoryItem: {
    gap: 5,
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#F9F9F9',
  },
  activeCategoryItem: {
    alignItems: 'center',
    gap: 5,
    padding: 10,
    backgroundColor: colors.white,
    borderLeftColor: colors.purpleColor,
    borderLeftWidth: 5,
  },
  categoryText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  separator: {
    height: 1,
    width: '70%',
    backgroundColor: '#CCCCCC',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 0,
  },
  headerSibeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    flexWrap: 'wrap',
  },
})
