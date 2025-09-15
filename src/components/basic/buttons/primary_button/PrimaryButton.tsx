/* eslint-disable @typescript-eslint/no-explicit-any */
import { TextStyle, View, ViewStyle } from 'react-native'
import { ReactNode } from 'react'
import AppButton from '../app_button'
import colors from '@colors'

interface PrimaryButtonProps {
  text?: string
  onPress?: (e?: any) => void
  style?: ViewStyle
  textStyle?: TextStyle
  disabled?: boolean
  icon?: ReactNode
  loading?: boolean
}
export default function PrimaryButton({
  text,
  onPress,
  disabled,
  style,
  textStyle,
  icon,
  loading,
}: Readonly<PrimaryButtonProps>) {
  return (
    <AppButton
      disabled={disabled}
      loading={loading}
      text={text}
      onPress={onPress}
      style={{ alignSelf: 'stretch', ...style }}
      backgroundColor={colors.mainColor}
      icon={
        icon ? <View style={{ position: 'absolute', right: '5%' }}>{icon}</View> : undefined
      }
      padding={12}
      borderRadius={8}
      textStyle={{
        fontSize: 18,
        color: colors.white,
        fontWeight: 'bold',
        ...textStyle,
      }}
    />
  )
}
