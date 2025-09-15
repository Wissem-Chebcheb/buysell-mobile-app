/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef } from 'react'
import { Platform, View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import {
  FilterBottomSheetProps,
  FilterOffersSeller,
  SortBottomSheetProps,
} from '@Types/global.types'
import styles from './style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import { Controller, useForm } from 'react-hook-form'
import AppTextInput from '@components/basic/inputs/app_text_input'
import SelectDropdown from 'react-native-select-dropdown'
import { GitCommitHorizontal, LayoutGrid, UserCircle } from 'lucide-react-native'
import renderBackdrop from '@utils/bottomSheet'
import { t } from 'i18next'
import {
  useGetAllSubCategoriesOfCategoryQuery,
  useGetCategoriesByActivityQuery,
} from '@services/redux/features/activities/activitiesApi'

type FilterProductsByStatusProps = {
  products: any
  setProducts: any
  status: string
}

const filterProductsByStatus = ({
  products,
  setProducts,
  status,
}: FilterProductsByStatusProps) => {
  const filteredProducts = products.filter((product: any) => product.status === status)
  setProducts(filteredProducts)
}

const FilterBottomSheet = ({
  bottomSheetRef,
  handleSheetChanges,
  snapPoints,
  mainActivity,
  onFilter,
}: FilterBottomSheetProps) => {
  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({})
  const statusDropdownRef = useRef<SelectDropdown>(null)
  const subcategoryDropdownRef = useRef<SelectDropdown>(null)
  const categoryDropdownRef = useRef<SelectDropdown>(null)
  const { data: categories } = useGetCategoriesByActivityQuery(
    { code: mainActivity },
    { skip: !mainActivity }
  )
  const category = watch('category')
  const subCategory = watch('subCategory')
  const { data: Subcategories } = useGetAllSubCategoriesOfCategoryQuery(
    { code: category },
    { skip: !category }
  )

  const onSubmit = (data: FilterOffersSeller) => {
    const { category, ...prev } = data
    onFilter(prev)
    bottomSheetRef?.current?.close()
  }
  const onReset = () => {
    reset()
    onFilter(null)
    bottomSheetRef?.current?.close()
  }
  return (
    <BottomSheet
      backdropComponent={renderBackdrop}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustPan"
      ref={bottomSheetRef}
      index={-1}
      onChange={handleSheetChanges}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View style={styles.bottomSheetMain}>
        <View style={{ gap: 10 }}>
          <View style={styles.gap20}>
            <Body.B16 text={'Filtrer'} fontWeight={'Bold'} textAlign="center" />
          </View>
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
        </View>
        <View style={{ paddingHorizontal: 16, gap: 30 }}>
          {/* <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                icon={<UserCircle size={20} color={colors.disabled} />}
                containerStyle={errors?.title ? { borderColor: colors.notificationColor } : {}}
                onChangeText={(value) => onChange(value)}
                value={value}
                inputProps={{
                  placeholder: t('common.Admin'),
                  placeholderTextColor: colors.inputPlaceHolder,
                }}
              />
            )}
            name="createdByName"
            rules={{ required: false }}
          /> */}

          <Controller
            name="category"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange } }) => (
              <AppDropDownSelect
                ref={categoryDropdownRef}
                data={categories}
                onSelect={(selectedItem: any) => {
                  onChange(selectedItem?.code)
                }}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    icon={<LayoutGrid size={20} color={colors.disabled} />}
                    text={selectedItem ? selectedItem.label : t('nav.categories')}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={styles.dropdownCustomButtonTextStyle}
                    onPress={() => {
                      categoryDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              />
            )}
          />
          <Controller
            name="subcategory"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange } }) => (
              <AppDropDownSelect
                ref={subcategoryDropdownRef}
                data={Subcategories}
                onSelect={(selectedItem: any) => {
                  onChange(selectedItem?.code)
                }}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    icon={<LayoutGrid size={20} color={colors.disabled} />}
                    text={selectedItem ? selectedItem.label : 'Sous-catégorie'}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={styles.dropdownCustomButtonTextStyle}
                    onPress={() => {
                      subcategoryDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              />
            )}
          />

          <Controller
            name="status"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange } }) => (
              <AppDropDownSelect
                ref={statusDropdownRef}
                data={[
                  { label: t('seller_offers.draft'), value: 'draft' },
                  { label: t('seller_orders.pending'), value: 'pending' },
                  { label: t('seller_offers.actif'), value: 'active' },
                  { label: t('seller_offers.disabled'), value: 'disabled' },
                  { label: t('seller_offers.rejected'), value: 'rejected' },
                  { label: t('seller_offers.disabled_by_admin'), value: 'disabled_by_admin' },
                ]}
                onSelect={(selectedItem: any) => {
                  onChange(selectedItem.value)
                }}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    icon={<GitCommitHorizontal size={20} color={colors.disabled} />}
                    text={selectedItem ? selectedItem.label : 'Etat'}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={styles.dropdownCustomButtonTextStyle}
                    onPress={() => {
                      statusDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              />
            )}
          />
        </View>
        <View style={styles.bottomSheetContent}>
          <PrimaryButton text={t('common.Confirmer')} onPress={handleSubmit(onSubmit)} />
          <AppButton
            text={t('common.reset')}
            style={{
              borderColor: colors.mainColor,
              borderWidth: 1,
              marginTop: Platform.OS === 'ios' ? 5 : 0,
            }}
            onPress={onReset}
            textStyle={{ color: colors.mainColor, fontWeight: '500' }}
            padding={12}
            borderRadius={8}
          />
        </View>
      </View>
    </BottomSheet>
  )
}

export default FilterBottomSheet
