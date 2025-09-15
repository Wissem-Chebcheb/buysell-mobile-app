import React, { FC, ReactNode } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
interface Props {
  children: ReactNode
  styles?: StyleProp<ViewStyle>
  timer: number
}
const AnimatedInput: FC<Props> = ({ styles, children, timer }) => {
  return <View>{children}</View>
}

export default AnimatedInput
