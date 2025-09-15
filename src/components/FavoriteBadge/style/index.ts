import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export const createCardStyles = (isLeft: boolean) =>
  StyleSheet.create({
    heartContainer: {
      backgroundColor: colors.white,
      padding: 4,
      borderRadius: 32,
      position: 'absolute',
      top: 2,
      ...(isLeft ? { left: 5 } : { right: 5 }),
      zIndex: 1000,
    },
  })
