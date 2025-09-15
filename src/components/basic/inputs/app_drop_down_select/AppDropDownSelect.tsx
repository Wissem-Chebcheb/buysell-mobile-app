/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from './style/index'
import colors from '@config/colors'
import SelectDropdown from 'react-native-select-dropdown'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { ReactNode, RefObject, forwardRef } from 'react'
import { t } from 'i18next'

interface AppDropDownSelectProps {
  data: any
  onSelect: (selectedItem: any, index: number) => void
  buttonTextAfterSelection: (selectedItem: any, index: number) => string
  rowTextForSelection: (item: any, index: number) => string
  renderCustomizedButtonChild?: (selectedItem: any, index: number) => ReactNode
  search?: boolean
  defaultValue?: any
  error?: boolean
  extraStyles?: any
  disabled?: boolean
  loadMoreData?: () => void

  // ref: RefObject<SelectDropdown>;
}
const AppDropDownSelect = forwardRef(
  (
    {
      data,
      onSelect,
      buttonTextAfterSelection,
      rowTextForSelection,
      renderCustomizedButtonChild,
      search = true,
      defaultValue,
      error,
      extraStyles,
      disabled,
      loadMoreData,
    }: AppDropDownSelectProps,
    ref
  ) => {
    return (
      <SelectDropdown
        ref={ref as RefObject<SelectDropdown>}
        renderCustomizedButtonChild={renderCustomizedButtonChild}
        search={search ? true : undefined}
        defaultValue={defaultValue}
        buttonStyle={[
          error ? styles.dropdownErrorStyle : styles.dropdownButtonStyle,
          extraStyles,
        ]}
        buttonTextStyle={styles.dropdownButtonTextStyle}
        dropdownStyle={styles.dropdownViewStyle}
        rowStyle={styles.dropdownRowStyle}
        rowTextStyle={styles.dropdownRowTextStyle}
        selectedRowStyle={styles.dropdownSelectedRowStyle}
        selectedRowTextStyle={styles.dropdownSelectedRowTextStyle}
        searchInputStyle={search ? styles.dropdownSearchInputStyle : undefined}
        searchInputTxtColor={search ? colors.inputPlaceHolder : undefined}
        searchInputTxtStyle={search ? styles.dropdownSearchInputTxtStyle : undefined}
        searchPlaceHolder={search ? t('common.Search') + '...' : undefined}
        renderDropdownIcon={() => (
          <Ionicons
            name="chevron-down-outline"
            size={22}
            color={disabled ? colors.inputPlaceHolder : colors.goodBlack}
          />
        )}
        onScrollEndReached={loadMoreData}
        data={data}
        onSelect={onSelect}
        buttonTextAfterSelection={buttonTextAfterSelection}
        rowTextForSelection={rowTextForSelection}
        disabled={disabled}
      />
    )
  }
)

AppDropDownSelect.displayName = 'AppDropDownSelect'

export default AppDropDownSelect
