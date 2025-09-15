/* eslint-disable @typescript-eslint/no-explicit-any */
import colors from '@config/colors'
import i18next, { changeLanguage } from 'i18next'
import { View, Text } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import selectorStyles from './style'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

interface LanguageOption {
  title: string
  icon: string
  code: string
}

const languageOptions: LanguageOption[] = [
  { title: 'عربية', icon: 'alphabetical', code: 'ar' },
  { title: 'Français', icon: 'alphabetical', code: 'fr' },
  { title: 'English', icon: 'alphabetical', code: 'en' },
]

const LanguageSelector = () => {
  return (
    <SelectDropdown
      buttonStyle={{ backgroundColor: 'transparent', width: 150, height: 40 }}
      rowStyle={{
        backgroundColor: colors.white,
        borderColor: colors.tagBorders,
        width: 150,
      }}
      data={languageOptions}
      onSelect={(selectedItem) => {
        changeLanguage(selectedItem?.code)
      }}
      renderCustomizedButtonChild={(selectedItem: any) => {
        return (
          <View style={selectorStyles.dropdownButtonStyle}>
            <Text style={selectorStyles.dropdownButtonTxtStyle}>
              {(selectedItem && selectedItem.title) ||
                languageOptions.find((option) => option.code === i18next?.language)?.title}
            </Text>
            <Icon name={'chevron-up'} style={selectorStyles.dropdownButtonArrowStyle} />
          </View>
        )
      }}
      renderCustomizedRowChild={(item, index, isSelected) => {
        return (
          <View
            style={[
              selectorStyles.dropdownItemStyle,
              isSelected && selectorStyles.selectedItemStyle,
            ]}
          >
            <Text style={selectorStyles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
        )
      }}
      showsVerticalScrollIndicator={false}
      dropdownStyle={selectorStyles.dropdownMenuStyle}
    />
  )
}

export default LanguageSelector
