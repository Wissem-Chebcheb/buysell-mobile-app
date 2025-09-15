import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  messageContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  emptyMessagesContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
})
