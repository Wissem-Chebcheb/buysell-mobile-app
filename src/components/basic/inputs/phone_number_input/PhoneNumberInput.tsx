import { View, TextInput, Keyboard } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'
import colors from '@colors'
import { useState } from 'react'
import BorderSeparator from '@components/border_separator'
import { PhoneNumberInputProps } from '@Types/global.types'
import Body from '@components/Text/Body'

const PhoneNumberInput = ({
  inputProps,
  inputStyle,
  error,
  alignSelf,
  editable,
}: Readonly<PhoneNumberInputProps>) => {
  const [focus, setFocus] = useState(false)
  let colorType
  let colorBorder
  if (error) {
    colorType = colors.hot_red
    colorBorder = colors.hot_red
  } else if (focus) {
    colorType = colors.mainColor
    colorBorder = colors.mainColor
  } else {
    colorType = colors.goodDark
    colorBorder = colors.goodDark
  }
  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.AppTextInput,
          {
            alignSelf: alignSelf,
            borderColor: colorBorder,
            backgroundColor: editable ? colors.white : colors.tagBorders,
          },
        ]}
      >
        <AppText
          style={[
            styles.countryCode,
            {
              color: colorType,
            },
          ]}
          text="+213"
        />
        <BorderSeparator
          borderColor={colorBorder}
          borderWidth={0.3}
          height="75%"
          style={{
            alignSelf: 'center',
          }}
        />
        <TextInput
          editable={editable}
          cursorColor={colors.mainColor}
          placeholderTextColor={'rgba(0,0,0,0.5)'}
          onFocus={() => {
            setFocus(true)
          }}
          onBlur={() => {
            Keyboard.dismiss()
          }}
          onSubmitEditing={Keyboard.dismiss}
          onEndEditing={() => {
            setFocus(false)
            Keyboard.dismiss()
          }}
          style={[
            styles.TextInput,
            {
              color: colorType,

              borderColor: colorBorder,
            },
            inputStyle,
          ]}
          {...inputProps}
        />
      </View>

      {error && <Body.B14 text={error} color={colors.notificationColor} />}
    </View>
  )
}

export default PhoneNumberInput
