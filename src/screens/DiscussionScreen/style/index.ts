import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  searchInputContainer: {
    width: '100%',
    height: 42,
    borderRadius: 20,
    paddingHorizontal: 15,
    backgroundColor: colors.backgroundColor,
    borderWidth: 0,
  },
  searchInput: {
    width: '85%',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '400',
    color: colors.headerText,
    fontFamily: fonts.Inter_Regular,
  },
  inputContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sendButton: {
    marginLeft: 8,
    color: 'blue',
  },
  messageContainer: {
    padding: 10,
    backgroundColor: colors.drak,
    borderRadius: 8,
  },
  RecipientmessageContainer: {
    padding: 10,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  msgTimeText: {
    fontSize: 10,
    lineHeight: 16,
    fontFamily: 'Inter-Regular',
  },
  discussionContainer: {
    flexDirection: 'column-reverse',
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
    gap: 5,
  },
  imgLogo: { width: 30, height: 30, borderRadius: 50 },
  imgContainer: { borderRadius: 50, borderWidth: 1 },
  iconsContainer: { flexDirection: 'row', gap: 20 },
  msgContentRecipient: {
    flexDirection: 'column',
    gap: 5,
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  msgContentSender: {
    flexDirection: 'column',
    gap: 5,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  msgText: { fontSize: 16, lineHeight: 24, fontFamily: 'Inter-Regular', color: colors.white },
  headerText: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.disabled,
  },
})
