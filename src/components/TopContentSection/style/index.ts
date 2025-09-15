import { StyleSheet } from 'react-native'

const topStyles = (lang: string) =>
  StyleSheet.create({
    TopContent: {
      width: '100%',
      flexDirection: 'column',
      alignItems: 'center',

      flex: 1,
      height: '100%',
      paddingBottom: 10,
    },
    notFoundText: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      padding: 16,
    },
    TopContentHeader: {
      paddingHorizontal: 16,
      width: '100%',
      flexDirection: lang == 'ar' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    TopContentProducts: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 8,
      flex: 1,
    },
    TopContentHeaderText: {
      paddingBottom: 10,
      flex: 1,
    },
    TopContentViewAllText: {},
    centerSingleItem: {
      flexGrow: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
  })

export default topStyles
