import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default (lang: string) =>
  StyleSheet.create({
    mainContainer: { flex: 1, backgroundColor: colors.backgroundColor },
    container: {
      paddingHorizontal: 16,
      paddingVertical: 20,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      backgroundColor: colors.backgroundColor,
    },
    cartContainer: {
      height: '100%',

      flex: 1,
      padding: 16,
      flexDirection: 'column',
      gap: 10,
    },

    listContainer: {
      flex: 1,
      justifyContent: 'space-between',
    },

    header: {
      paddingHorizontal: 16,
      flexDirection: 'row',
      width: '100%',
      minHeight: '10%',
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    flexCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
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
    connectButton: {
      color: colors.white,
      paddingVertical: 12,
      borderRadius: 8,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    connectButtonText: {
      fontSize: 16,
      lineHeight: 24,
      color: colors.white,
      fontFamily: 'Inter-Bold',
    },
    p10: {
      paddingHorizontal: 10,
    },
    totalLoadingContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '30%',
    },

    rowContainer: {
      flexDirection: lang === 'ar' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
    },
    bottomContainer: {
      backgroundColor: colors.white,
      gap: 20,
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 10,
      borderTopRightRadius: 18,
      borderTopLeftRadius: 18,
      justifyContent: 'space-between',
    },
    gap10: {
      gap: 10,
    },
  })
