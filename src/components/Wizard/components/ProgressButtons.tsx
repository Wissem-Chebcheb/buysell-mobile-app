/* eslint-disable react/prop-types */
import React from 'react'
import { View } from 'react-native'

interface ProgressButtonsProps {
  renderPreviousButton: any
  renderNextButton: any
}
const ProgressButtons: React.FC<ProgressButtonsProps> = (props) => (
  <View
    style={{
      flexDirection: 'row',
      margin: 0,
      padding: 0,
      justifyContent: 'center',
      alignItems: 'center',
      height: 80,
    }}
  >
    <View style={{}}>{props.renderPreviousButton()}</View>
    <View style={{}}>{props.renderNextButton()}</View>
  </View>
)

export default ProgressButtons
