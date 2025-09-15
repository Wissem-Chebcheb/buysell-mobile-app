import React, { ReactNode, RefObject, forwardRef, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import { Check, ChevronDown, Search } from 'lucide-react-native'
import colors from '@config/colors'
import i18next, { t } from 'i18next'
import defaultStyles from './style/index'

interface AppDropDownMultiSelectProps {
  data: any[]
  selectedItems?: any[]
  onSelect: (selectedItems: any[], selectedItem?: any, selectedIndex?: number) => void
  buttonTextAfterSelection?: (selectedItems: any[], index: number) => string
  rowTextForSelection: (item: any, index: number) => string
  renderCustomizedButtonChild: (selectedItems: any[]) => ReactNode
  error?: boolean
  extraStyles?: any
  disabled?: boolean
}
const styles = defaultStyles(i18next.language)
const AppDropDownMultiSelect = forwardRef(
  (
    {
      data,
      selectedItems = [],
      onSelect,
      rowTextForSelection,
      buttonTextAfterSelection,
      renderCustomizedButtonChild,
      error,
      extraStyles,
      disabled,
    }: AppDropDownMultiSelectProps,
    ref
  ) => {
    const [currentSelection, setCurrentSelection] = useState<any[]>(selectedItems)
    const [first, setFirst] = useState<boolean>(true)

    useEffect(() => {
      if (first && selectedItems?.length > 0) {
        const updatedSelection = data.filter((item) => {
          if (selectedItems.includes(item.id)) return item
        })
        setCurrentSelection(updatedSelection)
      }
      if (selectedItems?.length === 0) setCurrentSelection([])
    }, [first, selectedItems])

    const handleSelect = (item: any) => {
      first && setFirst(!first)
      const isSelected = currentSelection.includes(item)
      const selectedIndex = currentSelection.indexOf(item)
      const updatedSelection = isSelected
        ? currentSelection.filter((selected) => selected !== item)
        : [...currentSelection, item]
      setCurrentSelection(updatedSelection)
      onSelect(updatedSelection, { ...item, isSelected }, selectedIndex)
    }

    return (
      <SelectDropdown
        ref={ref as RefObject<SelectDropdown>}
        renderCustomizedButtonChild={() => renderCustomizedButtonChild(currentSelection)}
        buttonStyle={[
          error ? styles.dropdownErrorStyle : styles.dropdownButtonStyle,
          extraStyles,
        ]}
        search={true}
        buttonTextStyle={styles.dropdownButtonTextStyle}
        dropdownStyle={styles.dropdownViewStyle}
        rowStyle={styles.dropdownRowStyle}
        rowTextStyle={styles.dropdownRowTextStyle}
        renderSearchInputLeftIcon={() => <Search size={20} color={colors.inputPlaceHolder} />}
        selectedRowStyle={styles.dropdownSelectedRowStyle}
        selectedRowTextStyle={styles.dropdownSelectedRowTextStyle}
        searchInputStyle={styles.dropdownSearchInputStyle}
        searchInputTxtColor={colors.inputPlaceHolder}
        searchInputTxtStyle={styles.dropdownSearchInputTxtStyle}
        searchPlaceHolder={t('common.Search') + '...'}
        renderDropdownIcon={() => (
          <ChevronDown
            size={22}
            color={disabled ? colors.inputPlaceHolder : colors.goodBlack}
          />
        )}
        data={data}
        onSelect={handleSelect}
        buttonTextAfterSelection={buttonTextAfterSelection}
        // rowTextForSelection={rowTextForSelection}
        renderCustomizedRowChild={(item, index) =>
          currentSelection.includes(item) ? (
            <View style={styles.dropdownSelectedRowChildStyle}>
              <Text style={{ color: colors.goodBlack }}>
                {rowTextForSelection(item, index)}
              </Text>
              <Check size={20} color={colors.cold_blue} />
            </View>
          ) : (
            <Text style={{ color: colors.goodBlack }}>{rowTextForSelection(item, index)}</Text>
          )
        }
        disabled={disabled}
      />
    )
  }
)

AppDropDownMultiSelect.displayName = 'AppDropDownMultiSelect'

export default AppDropDownMultiSelect
