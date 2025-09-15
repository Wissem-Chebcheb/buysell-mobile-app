import React from 'react'
import { View } from 'react-native'
import style from './style'
import Body from '@components/Text/Body'

interface FilterNumberProps {
  value: number | string
}

const FilterNumber: React.FC<FilterNumberProps> = ({ value }) => {
  return (
    <View style={style.styledView}>
      <Body.B10 text={value} color="white" />
    </View>
  )
}

export default FilterNumber
