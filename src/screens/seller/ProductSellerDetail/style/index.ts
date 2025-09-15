import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default (lang: string) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.backgroundColor,
      justifyContent: 'space-between',
    },
    switchContainer: {
      flexDirection: lang == 'ar' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      padding: 16,
    },
    bottomContainer: {
      gap: 10,
      padding: 16,
    },
    deleteButton: {
      borderColor: colors.notificationColor,
      borderWidth: 1,
    },
  })
