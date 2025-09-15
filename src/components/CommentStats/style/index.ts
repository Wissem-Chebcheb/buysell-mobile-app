import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  commentListContainer: {
    flexDirection: 'row',
    gap: 20,
    flex: 1,
    backgroundColor: colors.white,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  textEvaluation: {
    flex: 1,
    gap: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  progressEvaluation: {
    flex: 1,
    gap: 2,
  },
})
