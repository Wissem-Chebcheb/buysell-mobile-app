import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  container: {
    flexDirection: 'column',
    padding: 16,
    gap: 20,
  },
  profileDetailContainer: {
    backgroundColor: colors.white,
    gap: 20,
  },
  topSection: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 10,
  },
  commentTitle: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 10,
  },
  commentButton: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.purpleColor,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.purpleColor,
    fontFamily: 'Inter-Bold',
  },
  coverImg: {
    height: 100,
    width: 'auto',
  },
  footerContainer: {
    padding: 16,
    backgroundColor: colors.white,
  },
  bottomSpacing: {
    marginBottom: 15,
  },
  flatListContent: {
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
})
