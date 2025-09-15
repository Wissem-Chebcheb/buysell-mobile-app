import BottomSheet from '@gorhom/bottom-sheet'
import React, { ReactNode, useRef, useState } from 'react'
import { Platform, View, Dimensions } from 'react-native'
import styles from './style'
import Body from '@components/Text/Body'
import { LayoutGrid, MapPin } from 'lucide-react-native'
import colors from '@config/colors'
import { ActivityRes, WilayasRes } from '@Types/wilaya.types'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import AppButton from '@components/basic/buttons/app_button'
import SelectDropdown from 'react-native-select-dropdown'
import AppTextInput from '@components/basic/inputs/app_text_input'

import PrimaryButton from '@components/basic/buttons/primary_button'
import { FilterTypeProps } from '@Types/global.types'
import { optionsStore } from '@screens/home_page/HomeScreen.presenter'
import {
  useGetActivitiesNotEmptyQuery,
  useGetAllWilayasQuery,
} from '@services/redux/features/cities/citiesApi'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@services/redux/store'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { objectToQueryString } from '@screens/SearchResultScreen/SearchResultScreen.presenter'
import { t } from 'i18next'
import HeaderFilter from '@components/HeaderFilter'
import { ButtonOption } from '@components/basic/buttons/option_button/ButtonOption'
import { FlatList, ScrollView } from 'react-native-gesture-handler'
import {
  useGetAllSubCategoriesOfCategoryQuery,
  useGetCategoriesByActivityQuery,
} from '@services/redux/features/activities/activitiesApi'
import AppDropDownMultiSelect from '@components/basic/inputs/app_drop_down_multi_select'
import CustomBottomSheet from '@components/CustomBottomSheet'
const screenWidth = Dimensions.get('screen').width
interface FilterBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: any
  navigation: NavigationProp<ParamListBase>
  setSearchParams?: any
}
type WilayaSelectedProps = {
  handleChange: <K extends keyof FilterTypeProps>(
    field: K
  ) => (value: FilterTypeProps[K]) => void
  wilayaDropdownRef: React.RefObject<SelectDropdown>
  wilayasData: Array<WilayasRes> | null
  filterData: FilterTypeProps
}
const WilayaSelected = (props: WilayaSelectedProps) => (
  <AppDropDownSelect
    ref={props.wilayaDropdownRef}
    data={props.wilayasData}
    onSelect={(selectedItem: WilayasRes) => {
      props.handleChange('wilaya')([selectedItem.id])
    }}
    buttonTextAfterSelection={(selectedItem: WilayasRes) => {
      return selectedItem.name
    }}
    rowTextForSelection={(item: WilayasRes) => {
      return item.name
    }}
    renderCustomizedButtonChild={(_selectedItem, _index) => (
      <AppButton
        text={
          props.wilayasData?.find((wilaya) => wilaya.id === props.filterData.wilaya?.[0])
            ?.name ?? t('common.wilaya')
        }
        style={{
          ...styles.dropdownCustomButtonStyle,
        }}
        textStyle={styles.dropdownCustomButtonTextStyle}
        onPress={() => {
          props.wilayaDropdownRef.current?.openDropdown()
        }}
        icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
      />
    )}
  />
)

const DropdownSelected = ({
  data,
  dropdownRef,
  handleChange,
  value,
  name,
  placeholder,
  vider,
}: any) => (
  <AppDropDownSelect
    ref={dropdownRef}
    data={data}
    onSelect={(selectedItem: ActivityRes) => {
      handleChange(name)([selectedItem.code])
      if (vider) {
        vider()
      }
    }}
    buttonTextAfterSelection={(selectedItem: ActivityRes) => {
      return selectedItem.label
    }}
    rowTextForSelection={(item: ActivityRes) => {
      return item.label
    }}
    renderCustomizedButtonChild={(_selectedItem, _index) => (
      <AppButton
        text={
          data?.find((item: ActivityRes) => item.code === value?.[0])?.label ?? placeholder
        }
        style={{
          ...styles.dropdownCustomButtonStyle,
        }}
        textStyle={styles.dropdownCustomButtonTextStyle}
        onPress={() => {
          dropdownRef.current?.openDropdown()
        }}
        icon={<LayoutGrid size={25} color={colors.inputPlaceHolder} />}
      />
    )}
  />
)
interface PriceInputProps {
  handleChange: <K extends keyof FilterTypeProps>(
    field: K
  ) => (value: FilterTypeProps[K]) => void
  name: keyof FilterTypeProps
  title: string
  value: number | string
}

const HorizontalSeparator = () => <View style={{ width: 10 }} />
export const PriceInput: React.FC<PriceInputProps> = ({
  handleChange,
  name,
  title,
  value,
}) => {
  return (
    <AppTextInput
      keyboardType="numeric"
      onChangeText={(value) => handleChange(name)(value.replace(/\D/g, ''))}
      RightIcon={
        <View style={{ paddingRight: 10 }}>
          <Body.B14 text={t('DA')} />
        </View>
      }
      value={value?.toString()}
      inputStyle={{
        width: screenWidth * 0.25,
        maxWidth: 130,
        fontSize: 12,
        fontWeight: '600',
      }}
      inputProps={{
        placeholder: title,
        placeholderTextColor: colors.goodBlack,
      }}
    />
  )
}
type BoxFilterProps = {
  title: string
  children: ReactNode
}
export const BoxFilter = (props: BoxFilterProps) => (
  <View style={styles.BoxContent}>
    <Body.B16
      text={props.title}
      color={colors.goodBlack}
      style={{ fontWeight: '700' }}
      fontSize={18}
    />
    {props.children}
  </View>
)

const FilterBottomSheet: React.FC<FilterBottomSheetProps> = (props) => {
  const dispatch = useDispatch<AppDispatch>()
  const filterData = useSelector((state: RootState) => state.filter)
  const [loadingSubmit, setLoadingSubmit] = useState<boolean>(false)
  const { data: wilayasData, isSuccess: wilayasIsSuccess } = useGetAllWilayasQuery({})
  const { data: activityData, isSuccess: activityIsSuccess } = useGetActivitiesNotEmptyQuery()
  const { data: categories, isSuccess: categoriesIsSuccess } = useGetCategoriesByActivityQuery(
    { code: filterData.activity, notEmpty: true },
    { refetchOnMountOrArgChange: true }
  )
  const { data: subCategoryData, isSuccess: subCategoryIsSuccess } =
    useGetAllSubCategoriesOfCategoryQuery(
      {
        code: filterData.category,
        notEmpty: true,
      },
      { refetchOnMountOrArgChange: true }
    )
  const wilayaDropdownRef = useRef<SelectDropdown>(null)
  const activityDropdownRef = useRef<SelectDropdown>(null)
  const categorieDropdownRef = useRef<SelectDropdown>(null)
  const subCategorieDropdownRef = useRef<SelectDropdown>(null)

  const handleChange = (field: keyof FilterTypeProps) => (newValue: any) => {
    dispatch(setFilterData({ [field]: newValue }))
  }

  const handleSubmit = () => {
    setLoadingSubmit(true)
    const {
      statut,
      minPrice,
      maxPrice,
      sellerType,
      subCategory,
      activity,
      category,
      ...filteredData
    } = filterData
    const updatedData = {
      ...filteredData,
      minPrice,
      maxPrice,
      sellerType: sellerType && sellerType.length > 0 ? sellerType : undefined,
      subCategory: subCategory && subCategory.length > 0 ? subCategory : undefined,
      category: category && category.length > 0 ? [category] : undefined,
      activity: activity && activity.length > 0 ? [activity] : undefined,
    }
    if (!updatedData.sellerType) {
      delete updatedData.sellerType
    }
    props.bottomSheetRef?.current?.close()
    props.setSearchParams?.({
      data: updatedData,
      filter: objectToQueryString(updatedData),
    })
    if (props.navigation) {
      props.navigation.navigate('SearchResult', { data: updatedData })
    }
    setLoadingSubmit(false)
  }
  return (
    <CustomBottomSheet bottomSheetRef={props.bottomSheetRef} snapPoints={props.snapPoints}>
      <HeaderFilter />
      <ScrollView>
        <View style={styles.btmSheetContainer}>
          {activityData && activityIsSuccess && (
            <DropdownSelected
              data={activityData}
              handleChange={handleChange}
              vider={() => {
                categorieDropdownRef.current?.reset()
                subCategorieDropdownRef.current?.reset()
                handleChange('subCategory')([])
                handleChange('category')([])
              }}
              dropdownRef={activityDropdownRef}
              value={filterData.activity}
              name="activity"
              placeholder={t('common.activity')}
            />
          )}
          {categories && categoriesIsSuccess && (
            <DropdownSelected
              data={categories}
              handleChange={handleChange}
              dropdownRef={categorieDropdownRef}
              value={filterData.category}
              name="category"
              vider={() => {
                subCategorieDropdownRef.current?.reset()
                handleChange('subCategory')([])
              }}
              placeholder={t('nav.categories')}
            />
          )}
          {subCategoryData && subCategoryIsSuccess && (
            <AppDropDownMultiSelect
              ref={subCategorieDropdownRef}
              data={subCategoryData}
              selectedItems={filterData.subCategory || []}
              onSelect={(selectedItems, selectedItem, selectedIndex) => {
                handleChange('subCategory')(selectedItems.map((item) => item.code))
                // if (selectedItem?.isSelected) {
                //   deliveriesFieldArray.remove(selectedIndex)
                // } else {
                //   deliveriesFieldArray.append({
                //     wilayaId: selectedItem.id,
                //     price: 0,
                //     deliveryTime: 1,
                //   })
                // }
              }}
              rowTextForSelection={(item: WilayasRes) => item?.label}
              renderCustomizedButtonChild={(selectedItems: ActivityRes[]) => {
                const filteredSubCategories =
                  subCategoryData?.filter((subCat) =>
                    filterData.subCategory?.includes(subCat.code)
                  ) || []
                const subCategoryLabels = filteredSubCategories?.map((subCat) => subCat.label)
                return (
                  <AppButton
                    text={
                      filterData.subCategory?.length > 0 && filterData.subCategory.length > 0
                        ? subCategoryLabels.join(', ')
                        : `${t('seller_offers.sub_category')} *`
                    }
                    style={styles.dropdownMultiSelectCustomButton}
                    textStyle={[
                      styles.dropdownCustomButtonTextStyle,
                      filterData.subCategory &&
                        selectedItems.length && { color: colors.goodDark },
                    ]}
                    onPress={() => {
                      subCategorieDropdownRef.current?.openDropdown()
                    }}
                    icon={<LayoutGrid size={25} color={colors.inputPlaceHolder} />}
                  />
                )
              }}
            />
          )}
          {wilayasIsSuccess && wilayasData && (
            <WilayaSelected
              filterData={filterData}
              handleChange={handleChange}
              wilayaDropdownRef={wilayaDropdownRef}
              wilayasData={wilayasData}
            />
          )}
          <BoxFilter title={t('common.prix')}>
            <View style={styles.priceSection}>
              <PriceInput
                value={filterData.minPrice}
                title={t('common.min')}
                handleChange={handleChange}
                name="minPrice"
              />
              <View style={{ height: 1, backgroundColor: colors.gray, width: 32 }} />
              <PriceInput
                value={filterData.maxPrice}
                title={t('common.max')}
                handleChange={handleChange}
                name="maxPrice"
              />
            </View>
          </BoxFilter>
          <BoxFilter title={t('common.magasin')}>
            <View style={styles.btnsSection}>
              <FlatList
                contentContainerStyle={{ paddingRight: 10 }}
                data={optionsStore}
                showsHorizontalScrollIndicator={false}
                horizontal
                keyExtractor={(item) => item.value}
                ItemSeparatorComponent={HorizontalSeparator}
                renderItem={({ item: store }) => (
                  <ButtonOption
                    isSelected={filterData.sellerType?.includes(store.value)}
                    index={store.value}
                    key={store.value}
                    title={store.title}
                    onPress={() => {
                      const newSellerTypeArray = [...(filterData.sellerType ?? [])]
                      if (newSellerTypeArray.includes(store.value)) {
                        const valueIndex = newSellerTypeArray.indexOf(store.value)
                        newSellerTypeArray.splice(valueIndex, 1)
                      } else {
                        newSellerTypeArray.push(store.value)
                      }
                      handleChange('sellerType')(newSellerTypeArray)
                    }}
                  />
                )}
              />
            </View>
          </BoxFilter>
          {/* <BoxFilter title={t('common.statut')}>
            <View style={styles.btnsSection}>
              {optionsEtat?.map((statut, index) => (
                <ButtonOption
                  isSelected={filterData?.statut?.[index] === 1}
                  style={{ width: '32%' }}
                  index={statut.id}
                  onPress={() => {
                    const newStatutArray = [...(filterData?.statut ?? [])]
                    newStatutArray[index] = newStatutArray[index] === 0 ? 1 : 0
                    handleChange('statut')(newStatutArray)
                  }}
                  key={statut.id}
                  title={statut.title}
                />
              ))}
            </View>
          </BoxFilter> */}
          <PrimaryButton
            text={t('common.Search')}
            style={{ marginTop: Platform.OS === 'ios' ? 5 : 0 }}
            onPress={handleSubmit}
            loading={loadingSubmit}
          />
        </View>
      </ScrollView>
    </CustomBottomSheet>
  )
}

export default FilterBottomSheet
