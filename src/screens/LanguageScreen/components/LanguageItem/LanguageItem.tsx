import { View, Text, TouchableOpacity } from 'react-native'
import { RadioButton } from 'react-native-paper' // Import RadioButton component from the appropriate library
import colors from '@config/colors'
import { LanguageItemProps } from '@Types/global.types'
import { changeLanguage } from 'i18next'

const LanguageItem: React.FC<LanguageItemProps> = ({
  language,
  checked,
  setChecked,
  code,
  styles,
}: LanguageItemProps) => {
  return (
    <TouchableOpacity
      onPress={() => {
        setChecked(code)
        changeLanguage(code)
      }}
      style={styles.languageItem}
    >
      <View style={styles.itemContainer}>
        <Text style={styles.itemText}>{language}</Text>
        <RadioButton.Android
          color={colors.primary}
          value={code}
          status={checked === code ? 'checked' : 'unchecked'}
          onPress={() => {
            setChecked(code)
            changeLanguage(code)
          }}
        />
      </View>
      <View style={styles.separator}></View>
    </TouchableOpacity>
  )
}

export default LanguageItem
