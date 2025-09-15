import { StyleSheet } from 'react-native'
import colors from '@config/colors'

const itemStyle = (badgeColor: string, lang: string) =>
  StyleSheet.create({
    container: {
      flexDirection: 'column',
      backgroundColor: colors.white,
      padding: 16,
      borderRadius: 8,
      borderColor: colors.tagBorders,
      borderWidth: 1,
      gap: 15,
    },
    buttonText: {
      fontSize: 12,
      fontFamily: 'Inter-Regular',
      color: colors.drak,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingVertical: 5,
      paddingHorizontal: 10,
      borderColor: colors.tagBorders,
      borderWidth: 1,
      borderRadius: 6,
    },
    badgeContainer: {
      borderColor: badgeColor,
      borderWidth: 1,
      borderRadius: 20,
      marginLeft: 5,
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
    detailRow: {
      flexDirection: lang == 'ar' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
    },

    detailText: {
      fontSize: 12,
      lineHeight: 20,
      fontFamily: 'Inter-Regular',
      color: '#2C2C2C',
    },

    badgeText: {
      color: badgeColor,
      fontSize: 12,
      lineHeight: 16,
      fontFamily: 'Inter-SemiBold',
    },

    descriptionText: {
      color: colors.disabled,
      fontFamily: 'Inter-Regular',
      fontSize: 12,
      lineHeight: 20,
    },
    titleText: {
      flex: 1,
      color: '#2C2C2C',
      fontFamily: 'Inter-Bold',
      fontSize: 12,
      lineHeight: 20,
    },
    contentContainer: {
      flexDirection: 'column',
      flex: 1,
      gap: 7,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    img: {
      height: 80,
      width: 80,
      aspectRatio: 1,
      borderRadius: 6,
    },
    infoContainer: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    content: {
      flex: 1,
      flexDirection: 'row',
      gap: 10,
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
    separator2: {
      height: 1,
      width: '100%',
      backgroundColor: '#F0F0F0',
      alignSelf: 'center',
      justifyContent: 'center',
    },
    storeRow: {
      flexDirection: 'row',
      gap: 5,
      alignItems: 'center',
    },
  })

export default itemStyle
