import { StyleSheet } from 'react-native'
import colors from '@colors'
import fonts from '@config/fonts'

const createCardStyles = (type: number) =>
  StyleSheet.create({
    productCard: {
      flex: 1,
      borderColor: colors.tagBorders,
      backgroundColor: colors.white,
      borderWidth: 1,
      minWidth: '100%',
      borderRadius: 6,
    },
    productCardGrid: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      maxHeight: type == 1 ? 190 : 250,
      borderColor: colors.tagBorders,
      borderWidth: 1,
      gap: 5,
      backgroundColor: colors.white,
      borderRadius: 8,
    },
    productCardContent: {
      flex: 1,
      gap: 10,
      paddingBottom: 10,
      paddingHorizontal: 10,
      paddingTop: 15,
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    productCardContentGrid: {
      flex: 1,
      paddingHorizontal: 5,
      paddingVertical: 5,
      width: '100%',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 3,
    },
    productCardTitle: {
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: fonts.Inter_SemiBold,
      width: '100%',
      height: '100%',
    },
    productCardTitleGrid: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.Inter_SemiBold,
    },
    productCardDescription: {
      fontSize: 12,
      color: colors.disabled,
      lineHeight: 20,

      fontFamily: fonts.Inter_Medium,
    },
    productCardPrice: {
      fontSize: 12,

      color: '#2C2C2C',
      lineHeight: 20,
      fontWeight: '400',
      fontFamily: fonts.Inter_Regular,
    },
    productCardStore: {
      fontSize: 12,
      color: colors.purpleColor,
      lineHeight: 20,
      fontFamily: fonts.Inter_Regular,
      maxWidth: '65%',
    },
    productCheckedBadgeText: {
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
    cardImgSeller: {
      width: '100%',
      height: '100%',
      borderTopRightRadius: 6,
      borderTopLeftRadius: 6,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
    },
    cardImgGrid: {
      flex: 1,
      width: '100%',
      height: '100%',
      borderTopLeftRadius: 6,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 6,
    },
  })

export default createCardStyles
