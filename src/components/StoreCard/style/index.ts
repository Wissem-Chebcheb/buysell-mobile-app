import { StyleSheet } from 'react-native'
import colors from '@colors'
import fonts from '@config/fonts'
const createCardStyles = (type: number) =>
  StyleSheet.create({
    storeCard: {
      flex: 1,
      borderColor: colors.tagBorders,
      backgroundColor: colors.white,
      borderWidth: 1,
      width: '100%',
      borderRadius: 6,
    },
    storeCardGrid: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      maxHeight: type == 1 ? 190 : 250,
      borderColor: colors.tagBorders,
      borderWidth: 1,
      gap: 10,
      backgroundColor: colors.white,
      borderRadius: 8,
    },
    storeTitleContent: {
      flexDirection: 'row',
      gap: 5,
    },
    storeCardContent: {
      flex: 1,
      paddingHorizontal: 10,
      paddingVertical: 10,
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 5,
    },
    storeCardContentGrid: {
      flex: 1,
      paddingHorizontal: 5,
      paddingVertical: 5,
      width: '100%',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 5,
    },
    storeCardTitle: {
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: fonts.Inter_SemiBold,
      height: '100%',
      maxWidth: '90%',
    },
    storeCardTitleGrid: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.Inter_SemiBold,
    },
    storeCardPrice: {
      fontSize: 12,
      width: '100%',
      color: colors.disabled,
      lineHeight: 20,
      fontFamily: fonts.Inter_Regular,
    },
    storeCardStore: {
      fontSize: 12,
      width: '100%',
      color: colors.purpleColor,
      lineHeight: 20,
      fontFamily: fonts.Inter_Regular,
    },
    storeCardDescription: {
      width: '85%',
      fontSize: 11,

      color: colors.disabled,
      lineHeight: 20,
      fontFamily: fonts.Inter_Medium,
    },
    storeCheckedBadgeText: {
      fontSize: 11,
      textAlign: 'center',
      color: colors.goodGreen,
      lineHeight: 20,
      fontFamily: fonts.Inter_Medium,
    },
    cardImg: {
      flex: 1,
      width: '100%',
      borderTopRightRadius: 6,
      borderTopLeftRadius: 6,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
    },
    cardImgGrid: {
      flex: 1,

      width: '100%',
      borderTopLeftRadius: 6,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 6,
    },
  })

export default createCardStyles
