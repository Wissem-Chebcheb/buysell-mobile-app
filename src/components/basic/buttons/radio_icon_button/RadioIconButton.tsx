import { View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
import radioStyle from './style'
import { RadioButton } from 'react-native-paper'
import { ReactNode } from 'react'
import AppText from '@components/basic/app_text'
import colors from '@config/colors'

interface RadioIconButtonProps {
  value: string
  onPress: () => void
  status: 'checked' | 'unchecked'
  icon: ReactNode
  label: string
  styleContainer?: StyleProp<ViewStyle>
}
export default function RadioIconButton({
  value,
  onPress,
  status,
  icon,
  label,
  styleContainer,
}: Readonly<RadioIconButtonProps>) {
  const styles = radioStyle(status)
  return (
    <TouchableOpacity style={[styles.RadioIconButton, styleContainer]} onPress={onPress}>
      <View style={styles.iconText}>
        {icon}

        <AppText text={label} style={styles.label} />
      </View>
      <RadioButton.Android
        value={value}
        status={status}
        onPress={onPress}
        uncheckedColor={colors.inputPlaceHolder}
        color={colors.mainColor}
      />
    </TouchableOpacity>
  )
}
