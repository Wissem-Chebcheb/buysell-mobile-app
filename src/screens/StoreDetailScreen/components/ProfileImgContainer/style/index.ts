import { StyleSheet } from 'react-native'
import colors from '@config/colors'

const itemStyles = (windowWidth: number) =>
  StyleSheet.create({
    checkContainer: {
      position: 'absolute',
      zIndex: 99999,
      bottom: -2,
      right: 2,
    },
    profileImgContainer: {
      backgroundColor: colors.white,
      borderRadius: 999,
      borderColor: colors.tagBorders,
      borderWidth: 1,

      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      bottom: -(windowWidth * 0.08),

      left: 16,
      zIndex: 999,
    },
    profileImg: {
      width: windowWidth * 0.18,
      height: windowWidth * 0.18,
      zIndex: 999,
      borderRadius: 999,
    },
    padding10: {
      padding: 10,
    },
  })

export default itemStyles
