import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import segmentedStyle from './style'
import { SegmentedControllerProps } from '@Types/global.types'

const SegmentedController: React.FC<SegmentedControllerProps> = ({
  selectedIndex,
  setSelectedIndex,
  options,
  color,
  textSize,
}) => {
  const handleOptionPress = (index: number) => {
    setSelectedIndex(index)
  }

  const styles = segmentedStyle(color, textSize)

  return (
    <View style={styles.container}>
      {options.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.option, index === selectedIndex && styles.selectedOption]}
          onPress={() => handleOptionPress(index)}
        >
          <Text style={[styles.optionText, index === selectedIndex && styles.selectedOptionText]}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default SegmentedController
