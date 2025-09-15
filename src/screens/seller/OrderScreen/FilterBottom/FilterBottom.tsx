import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import renderBackdrop from '@utils/bottomSheet'
import { icons } from 'lucide-react-native'
import React, { useRef } from 'react'
import styles from '../style'
import SelectDropdown from 'react-native-select-dropdown'
import { t } from 'i18next'
import { Platform, View } from 'react-native'
import HeaderFilter from '@components/HeaderFilter'
import { BoxFilter } from '@components/FilterBottomSheet/FilterBottomSheet'
import { ButtonOption } from '@components/basic/buttons/option_button/ButtonOption'
import { OrderOption } from '@Types/global.types'
import { FlatList } from 'react-native-gesture-handler'
import PrimaryButton from '@components/basic/buttons/primary_button'
import CustomBottomSheet from '@components/CustomBottomSheet'
interface FilterBottomProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints?: any
  customerSelected?: string[]
  wilayaSelected?: string[]
  customersData: any[]
  wilayaData: any[]
  handleChange: (id: string, type?: string) => void
  handleReset?: () => void
  statusSelected: OrderOption[]
  toggleStatus(item: OrderOption): void
  activeTab: number
  listStatus: OrderOption[]
  isSelected: (newValue: string) => boolean
  handleFilter: () => void
}
type DropSelectedProps = {
  DropdownRef?: React.RefObject<SelectDropdown>
  data: any[]
  handleChange: (id: string, type: string) => void
  elementSelected?: string[]
  name: 'User' | 'MapPin'
  type: string
}
const DropSelect: React.FC<DropSelectedProps> = ({
  name,
  data,
  elementSelected,
  handleChange,
  DropdownRef,
  type,
}) => {
  const LucideIcon = icons[name]

  let textValue = ''
  if (type == 'wilaya') {
    textValue =
      data?.find((element: any) => element?.code == elementSelected?.[0])?.name ||
      t('common.wilaya')
  } else {
    textValue =
      elementSelected?.[0] && data?.find((element: any) => element?.id == elementSelected?.[0])
        ? `${data.find((element: any) => element?.id == elementSelected?.[0])?.firstName} ${data.find((element: any) => element?.id == elementSelected?.[0])?.lastName}`
        : t('seller_orders.client')
  }
  return (
    <AppDropDownSelect
      data={data}
      ref={DropdownRef}
      onSelect={(selectedItem: any) => {
        const selectValue = type === 'wilaya' ? selectedItem?.code : selectedItem?.id
        handleChange(selectValue, type)
      }}
      buttonTextAfterSelection={(selectedItem: any) => {
        return type === 'wilaya'
          ? selectedItem?.name
          : `${selectedItem?.firstName} ${selectedItem?.lastName}`
      }}
      rowTextForSelection={(item: any) => {
        return type === 'wilaya' ? item?.name : `${item?.firstName} ${item?.lastName}`
      }}
      renderCustomizedButtonChild={(_selectedItem, _index) => (
        <AppButton
          text={textValue}
          style={{
            ...styles.dropdownCustomButtonStyle,
          }}
          textStyle={styles.dropdownCustomButtonTextStyle}
          onPress={() => {
            DropdownRef?.current?.openDropdown()
          }}
          icon={<LucideIcon size={25} color={colors.inputPlaceHolder} />}
        />
      )}
    />
  )
}
const FilterBottom: React.FC<FilterBottomProps> = (props) => {
  const customerDropdownRef = useRef<SelectDropdown>(null)
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  return (
    <CustomBottomSheet bottomSheetRef={props.bottomSheetRef} snapPoints={props.snapPoints}>
      <HeaderFilter
      // viewStyle={{ marginBottom: 10, borderBottomWidth: 0.2 }}
      // bottomSheetRef={props.bottomSheetRef}
      />
      <View style={styles.filterBottomContainer}>
        <DropSelect
          name="User"
          elementSelected={props.customerSelected}
          data={props.customersData}
          handleChange={props.handleChange}
          DropdownRef={customerDropdownRef}
          type="client"
        />
        <DropSelect
          name="MapPin"
          elementSelected={props.wilayaSelected}
          data={props.wilayaData}
          handleChange={props.handleChange}
          DropdownRef={wilayaDropdownRef}
          type="wilaya"
        />

        <BoxFilter title={t('common.statut')}>
          <FlatList
            horizontal={false}
            numColumns={3}
            columnWrapperStyle={{ columnGap: 10, justifyContent: 'flex-start' }}
            contentContainerStyle={{ gap: 10 }}
            data={
              props.activeTab === 1
                ? props.listStatus.filter((s) => !s.isCompleted)
                : props.listStatus.filter((s) => s.isCompleted)
            }
            ItemSeparatorComponent={() => <View style={{ width: 25 }}></View>}
            renderItem={({ item, index }) => (
              <ButtonOption
                isSelected={props.isSelected(item.value)}
                index={index}
                textStyle={{ fontSize: 14 }}
                style={props.activeTab === 2 ? { width: '31%' } : {}}
                onPress={() => props.toggleStatus(item)}
                key={index}
                title={item.label}
              />
            )}
          />
          <PrimaryButton
            text={t('common.Search')}
            style={{
              marginTop: Platform.OS === 'ios' ? 5 : 0,
            }}
            onPress={props.handleFilter}
            textStyle={{ fontWeight: '500' }}
          />
          <AppButton
            text={t('common.reset')}
            style={{
              borderColor: colors.mainColor,
              borderWidth: 1,
              marginTop: Platform.OS === 'ios' ? 5 : 0,
            }}
            onPress={props.handleReset}
            textStyle={{ color: colors.mainColor, fontWeight: '500' }}
            padding={12}
            borderRadius={8}
          />
          {/* {props.listStatus?.map((statut, index) => (
             
            ))} */}
        </BoxFilter>
      </View>
    </CustomBottomSheet>
  )
}

export default FilterBottom
