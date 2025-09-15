import colors from '@config/colors'
import React from 'react'
import { View, StyleSheet } from 'react-native'

const DividerDot = () => {
  return (
    <View style={styles.container}>
      <View style={styles.divider} />
      <View style={styles.dot} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    flex: 1,
    height: 1.5,
    backgroundColor: colors.disabled,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.disabled,
    marginLeft: 0,
  },
})

export default DividerDot
