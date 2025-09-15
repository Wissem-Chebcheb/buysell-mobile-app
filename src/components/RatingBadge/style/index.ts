import { StyleSheet } from 'react-native'
import colors from '@config/colors'

type DynamicStyles = {
  top?: number
  bottom?: number
  right?: number
  left?: number
}

const getDynamicStyles = (isTop: boolean, isRight: boolean): DynamicStyles => {
  let dynamicStyles: DynamicStyles = {}

  if (isTop) {
    dynamicStyles = { top: 3, right: 1 }
  } else {
    dynamicStyles = { bottom: 5 }
    if (isRight) {
      dynamicStyles.right = 7
    } else {
      dynamicStyles.left = 7
    }
  }

  return dynamicStyles
}

export const cardStyles = (isTop: boolean, isRight: boolean) => {
  const dynamicStyles = getDynamicStyles(isTop, isRight)
  return StyleSheet.create({
    ratingContainer: {
      paddingVertical: 0,
      paddingHorizontal: 5,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 5,
      borderRadius: 10,
      position: 'absolute',
      zIndex: 1000,
      backgroundColor: colors.white,
      ...dynamicStyles,
    },
    secondaryRatingContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      borderRadius: 34,
    },
    textStyle: {
      fontSize: 12,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: 'Inter-Regular',
      color: colors.drak,
    },
    textStyleSecondary: {
      fontSize: 12,
      fontWeight: '600',
      lineHeight: 20,
      fontFamily: 'Inter-Regular',
      color: colors.disabled,
    },
  })
}
