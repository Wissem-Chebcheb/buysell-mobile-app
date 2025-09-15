import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default (lang: string, disabled?: boolean) =>
  StyleSheet.create({
    header: {
      minHeight: '10%',
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerText: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: 'Inter-Bold',
      color: colors.drak,
    },

    itemContent: {
      flex: 1,
      flexDirection: lang == 'ar' ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      width: '100%',
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    itemText: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: 'Inter-Regular',
      color: disabled ? colors.disabled : colors.drak,
    },
    itemTextRed: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: 'Inter-Regular',
      color: colors.notificationColor,
    },
    profileItem: {
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      paddingHorizontal: 16,
      borderColor: '#DEDEDE',
      borderWidth: 0.2,
    },
  })
