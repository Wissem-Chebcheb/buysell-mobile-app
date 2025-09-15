import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  commentContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 5,
  },
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.white,
    borderRadius: 999,
    borderColor: colors.tagBorders,
    padding: 7,
    borderWidth: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  replyCommentContainer: {
    backgroundColor: colors.backgroundColor,
    padding: 10,
    gap: 5,
    borderRadius: 6,
  },
  companyNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerComment: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
})
