import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default (lang: string) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: colors.white,
      paddingHorizontal: 5,
    },

    headerContainer: {
      flexDirection: lang === 'ar' ? 'row-reverse' : 'row',
      paddingHorizontal: 5,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  })
