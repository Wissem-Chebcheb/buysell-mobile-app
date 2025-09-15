import {
  View,
  TextInput,
  TextInputProps,
  TextStyle,
  ViewStyle,
  Pressable,
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native'
import inputStyles from './style/index'
import { ReactNode, RefObject, useState } from 'react'
import AppText from '@components/basic/app_text'
import colors from '@colors'
import { defaultStyle } from '@config/styles'

interface AppTextInputProps {
  icon?: ReactNode
  RightIcon?: ReactNode
  width?: number | string
  inputProps?: Omit<TextInputProps, 'style'>
  inputStyle?: TextStyle
  containerStyle?: ViewStyle
  itemsDirection?: 'row' | 'row-reverse'
  error?: string
  alignSelf?: 'flex-start' | 'flex-end' | 'center' | 'stretch'
  onSubmitEditing?: () => void
  onKeyPress?: (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => void
  multiline?: boolean
  numberOfLines?: number
  onChangeText?: (value: string) => void
  value?: string
  editable?: boolean
  keyboardType?: KeyboardTypeOptions
  textAlignVertical?: string
  inputRef?: RefObject<TextInput>
  defaultValue?: string
  secureTextEntry?: boolean
}
export default function AppTextInput({
  // width,
  inputProps,
  inputStyle,
  itemsDirection = 'row',
  icon,
  RightIcon,
  error,
  alignSelf,
  containerStyle,
  onSubmitEditing,
  onKeyPress,
  numberOfLines,
  multiline,
  onChangeText,
  value,
  editable = true,
  keyboardType,
  textAlignVertical = 'center',
  inputRef,
  defaultValue,
  secureTextEntry,
}: Readonly<AppTextInputProps>) {
  const [focus, setFocus] = useState(false)

  const styles = inputStyles(multiline, editable)
  let textColor

  if (error) {
    textColor = colors.hot_red
  } else if (focus) {
    textColor = colors.fontColor
  } else {
    textColor = colors.goodBlack
  }
  const combinedStyles = [
    defaultStyle.text,
    styles.TextInput,
    {
      textAlignVertical: textAlignVertical,
      color: textColor,
      // Add more styles as needed
    },
    inputStyle,
  ]
  const getBorderColor = () => {
    if (error) {
      return colors.hot_red
    } else if (focus) {
      return colors.mainColor
    } else {
      return colors.goodBlack
    }
  }
  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.AppTextInput,
          {
            flexDirection: itemsDirection,
            // width: width,
            alignSelf: alignSelf,
            borderColor: getBorderColor(),
            borderWidth: 0.7,
          },
          containerStyle,
        ]}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          ref={inputRef}
          keyboardType={keyboardType}
          editable={editable}
          cursorColor={colors.primary}
          placeholderTextColor={colors.medium}
          onFocus={() => {
            setFocus(true)
          }}
          defaultValue={defaultValue}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onEndEditing={() => setFocus(false)}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          onKeyPress={onKeyPress}
          value={value}
          style={combinedStyles}
          secureTextEntry={secureTextEntry}
          {...inputProps}
        />
        {RightIcon && (
          <Pressable onPress={() => {}} style={styles.rightIconContainer}>
            {RightIcon}
          </Pressable>
        )}
      </View>
      {error && <AppText style={styles.errorStyle} text={error} />}
    </View>
  )
}
