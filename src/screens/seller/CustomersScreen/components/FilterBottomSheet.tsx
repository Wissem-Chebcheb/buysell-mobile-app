/* eslint-disable react/prop-types */
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import HeaderFilter from '@components/HeaderFilter'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import renderBackdrop from '@utils/bottomSheet'
import { icons } from 'lucide-react-native'
import { SharedValue } from 'react-native-reanimated'
import SelectDropdown from 'react-native-select-dropdown'
import styles from '../style'
import { useRef } from 'react'
import { KeyboardAvoidingView, Platform, View } from 'react-native'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { t } from 'i18next'
import Body from '@components/Text/Body'
import { FilterDataType } from '../CustomerScreen.presenter'
import { CustomerData } from '@Types/order.types'
import AppDatePicker from '@components/AppDatePicker'
import { BoxFilter, PriceInput } from '@components/FilterBottomSheet/FilterBottomSheet'
import CustomBottomSheet from '@components/CustomBottomSheet'
interface FilterProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: (number | string)[] | SharedValue<(string | number)[]> | undefined
  handleChange: (
    id: string | Date | FilterDataType['nbr_purchase'] | FilterDataType['total_purchase'],
    type: keyof FilterDataType
  ) => void
  wilayaData: any
  customerData: CustomerData[]
  loadMoreData: () => void
  resetFilter: () => void
  filterData: FilterDataType
  handleFilter: () => void
}

type DropSelectedProps = {
  DropdownRef?: React.RefObject<SelectDropdown>
  data: any[]
  handleChange: (id: string, type: keyof FilterDataType) => void
  elementSelected?: any
  name: 'User' | 'MapPin'
  type: keyof FilterDataType
  loadMoreData?: () => void
}
const DropSelect: React.FC<DropSelectedProps> = ({
  name,
  data,
  elementSelected,
  handleChange,
  DropdownRef,
  type,
  loadMoreData,
}) => {
  const LucideIcon = icons[name]
  let textValue

  if (type === 'wilaya') {
    if (Array.isArray(data)) {
      const foundElement = data.find((element: any) => element?.code == elementSelected)
      textValue = foundElement?.name ?? t('common.wilaya')
    } else {
      textValue = t('common.wilaya')
    }
  } else {
    if (Array.isArray(data)) {
      const foundElement = data.find((element: any) => element?.fullname == elementSelected)
      textValue = foundElement ? `${foundElement.fullname}` : t('dashboard.clients')
    } else {
      textValue = t('dashboard.clients')
    }
  }
  return (
    <AppDropDownSelect
      data={data}
      loadMoreData={loadMoreData}
      onSelect={(selectedItem: any) => {
        const selectValue = type === 'wilaya' ? selectedItem?.code : selectedItem?.fullname
        handleChange(selectValue, type)
      }}
      buttonTextAfterSelection={(selectedItem: any) => {
        return type === 'wilaya' ? selectedItem?.name : selectedItem?.fullname
      }}
      rowTextForSelection={(item: any) => {
        return type === 'wilaya' ? item?.name : item?.fullname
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

export const FilterBottomSheet: React.FC<FilterProps> = ({
  bottomSheetRef,
  snapPoints,
  handleChange,
  wilayaData,
  customerData,
  loadMoreData,
  filterData,
  resetFilter,
  handleFilter,
}) => {
  const customerDropdownRef = useRef<SelectDropdown>(null)
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  return (
    <CustomBottomSheet snapPoints={['85%']} bottomSheetRef={bottomSheetRef}>
      <KeyboardAvoidingView behavior="height" keyboardVerticalOffset={150}>
        <HeaderFilter />
        <View style={styles.filterContent}>
          <DropSelect
            name="MapPin"
            elementSelected={filterData.wilaya}
            data={wilayaData}
            handleChange={handleChange}
            DropdownRef={wilayaDropdownRef}
            type="wilaya"
          />
          <DropSelect
            name="User"
            elementSelected={filterData.customer}
            data={customerData}
            handleChange={handleChange}
            DropdownRef={customerDropdownRef}
            type="customer"
            loadMoreData={loadMoreData}
          />
          <AppDatePicker
            value={filterData.date}
            handleChange={(date) => handleChange(date, 'date')}
          />
          {/* <BoxFilter title={t('common.nbr_purchase')}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <PriceInput
                value={filterData.nbr_purchase.min}
                title={t('common.min')}
                handleChange={() => (v: any) =>
                  handleChange(
                    { min: parseFloat(v), max: filterData.nbr_purchase.max },
                    'nbr_purchase'
                  )
                }
                name="minPrice"
              />
              <View style={{ height: 1, backgroundColor: colors.gray, width: 32 }} />
              <PriceInput
                value={filterData.nbr_purchase.max}
                title={t('common.max')}
                handleChange={() => (v: any) =>
                  handleChange(
                    { max: parseFloat(v), min: filterData.nbr_purchase.min },
                    'nbr_purchase'
                  )
                }
                name="maxPrice"
              />
            </View>
          </BoxFilter> */}
          <BoxFilter title={t('common.total_purchase')}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <PriceInput
                value={filterData.total_purchase.min}
                title={t('common.min')}
                handleChange={() => (v: any) =>
                  handleChange(
                    { min: v ? parseFloat(v) : 0, max: filterData.total_purchase.max },
                    'total_purchase'
                  )
                }
                name="minPrice"
              />
              <View style={{ height: 1, backgroundColor: colors.gray, width: 32 }} />
              <PriceInput
                value={filterData.total_purchase.max}
                title={t('common.max')}
                handleChange={() => (v: any) =>
                  handleChange(
                    { max: v ? parseFloat(v) : 0, min: filterData.total_purchase.min },
                    'total_purchase'
                  )
                }
                name="maxPrice"
              />
            </View>
          </BoxFilter>
          {/* <Body.B16 text={'Âge'} style={{ fontWeight: '700' }} /> */}
          {/* <View style={styles.btnsSection}>
          {optionsAge.map((store, index) => (
            <ButtonOption
              isSelected={ageSelected === store.value}
              index={store.value}
              key={store.value}
              style={index === 3 ? { width: '17%' } : { width: '22%' }}
              title={store.title}
              onPress={() => {
                handleChange(store.value, 'age')
              }}
            />
          ))}
        </View> */}
          <View style={{ gap: 20, marginTop: 5 }}>
            <PrimaryButton
              onPress={handleFilter}
              textStyle={{ fontSize: 16 }}
              text={t('common.Search')}
            />
            <PrimaryButton
              style={{
                backgroundColor: '#fff',
                borderColor: colors.mainColor,
                borderWidth: 1,
              }}
              onPress={resetFilter}
              textStyle={{ color: colors.mainColor, fontSize: 16 }}
              text={t('common.reset')}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </CustomBottomSheet>
  )
}
