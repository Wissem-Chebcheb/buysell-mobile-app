import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default (lang: string) =>
  StyleSheet.create({
    languageContainer: {
      flex: 1,
      paddingTop: 5,
      backgroundColor: colors.backgroundColor,
      gap: 1,
    },
    languageItemContainer: {
      flex: 1,
      backgroundColor: colors.white,
      gap: 1,
    },
    languageItem: {
      backgroundColor: colors.white,
      paddingVertical: 20,
      paddingHorizontal: 16,
      width: '100%',
    },
    itemText: {
      color: '#272626',
      fontSize: 16,
      lineHeight: 24,
    },
    itemContainer: {
      flexDirection: lang === 'ar' ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    separator: {
      height: 1,
      width: '100%',
      backgroundColor: '#F0F0F0',
      alignSelf: 'center',
      justifyContent: 'center',
      position: 'absolute',
      bottom: 0,
    },
  })
