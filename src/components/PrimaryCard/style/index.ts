import { StyleSheet } from 'react-native'
import colors from '@colors'
import fonts from '@config/fonts'

const createCardStyles = (type: number) =>
  StyleSheet.create({
    primaryCard: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'flex-start',
      maxWidth: type == 1 ? 140 : 180,
      maxHeight: type == 1 ? 190 : 250,
      borderColor: colors.tagBorders,
      backgroundColor: colors.white,
    },
    primaryCardContent: {
      paddingTop: 10,
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    primaryCardTitle: {
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: fonts.Inter_SemiBold,
    },
    primaryCardDescription: {
      fontSize: 11,
      textAlign: 'center',
      color: colors.disabled,
      lineHeight: 20,
      fontFamily: fonts.Inter_Medium,
    },
    coverContainer: {
      flex: 1,
      height: type === 1 ? 105 : 150,
    },
    cardImg: {
      flex: 1,
      width: type == 1 ? 140 : 180,
      borderTopRightRadius: 6,
      borderTopLeftRadius: 6,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
    },
  })

export default createCardStyles
