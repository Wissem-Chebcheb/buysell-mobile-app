import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export const createCardStyles = (isLeft: boolean) =>
  StyleSheet.create({
    promoContainer: {
      paddingHorizontal: 8,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: 5,
      borderRadius: 6,
      position: 'absolute',
      top: 5,
      ...(isLeft ? { left: 7 } : { right: 5 }),
      zIndex: 1000,
      backgroundColor: colors.notificationColor,
    },
    textStyle: {
      fontSize: 11,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: 'Inter-Regular',
      color: colors.white,
    },
  })
