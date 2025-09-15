import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  shopContainer: {
    backgroundColor: colors.white,
    padding: 4,
    borderRadius: 32,
    position: 'absolute',
    bottom: 5,
    right: 5,
    zIndex: 1000,
  },
})
