import { StyleSheet } from 'react-native'
import colors from '@colors'

const createCardStyles = () =>
  StyleSheet.create({
    storeCard: {
      borderColor: colors.tagBorders,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderRadius: 6,
    },

    cardImg: {
      flex: 1,
      width: '100%',
      height: '100%',
      borderRadius: 6,
    },
  })

export default createCardStyles
