import colors from '@config/colors'
import { hp } from '@utils/constants'
import React from 'react'
import { StyleProp, TouchableOpacity, ViewStyle } from 'react-native'
import { StyleSheet, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'

const ProgressBar = ({
  progress,
  styleContainer,
  onMuted,
  mute,
}: {
  progress: number
  mute: boolean
  styleContainer?: StyleProp<ViewStyle>
  onMuted: () => void
}) => {
  return (
    <View
      style={{
        display: 'flex',
        alignItems: 'center',
        position: 'absolute',
        width: '90%',
        bottom: hp(3.5),
        marginHorizontal: '5%',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        zIndex: 1500,
      }}
    >
      <View style={[styles.progressContainer, styleContainer]}>
        {/* Progression Actuelle */}
        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
      </View>
      <TouchableOpacity onPress={onMuted}>
        <Ionicons
          name={mute ? 'volume-mute' : 'volume-high'}
          style={{
            fontSize: 22,
            color: 'white',
            padding: 5,
            backgroundColor: 'rgba(151,151,151,0.3)',
            borderRadius: 100,
            zIndex: 50,
          }}
        />
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
  progressContainer: {
    height: 5,
    width: '90%',
    backgroundColor: 'rgba(207, 207, 207, 0.94)',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.mainColor,
  },
})
export default ProgressBar
