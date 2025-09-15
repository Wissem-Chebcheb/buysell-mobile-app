import { TouchableOpacity, Text } from 'react-native'
import styles from './style/index'
import colors from '@config/colors'
import { ActivityIndicator } from 'react-native-paper'
import { AppButtonProps } from '@Types/global.types'

const AppButton = ({
  text,
  loading,
  loadingColor = colors.white,
  onPress,
  backgroundColor,
  style,
  icon,
  itemsDirection = 'row',
  padding = 10,
  borderRadius = 8,
  children,
  textStyle,
  disabled = false,
}: Readonly<AppButtonProps>) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.container,
        {
          backgroundColor: disabled ? colors.disabled : backgroundColor,
          opacity: disabled ? 0.7 : 1,
          flexDirection: itemsDirection,
          padding,
          borderRadius,
        },
        style,
      ]}
      onPress={onPress}
    >
      {icon}
      {loading && <ActivityIndicator color={loadingColor} />}
      {text && !loading && <Text style={[styles.text, textStyle]}>{text}</Text>}
      {children}
    </TouchableOpacity>
  )
}

export default AppButton
