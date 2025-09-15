/* eslint-disable @typescript-eslint/no-explicit-any */
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { Truck, X } from 'lucide-react-native'
import { useEffect, useRef, useState } from 'react'
import { Pressable, TouchableOpacity, View } from 'react-native'
import { Checkbox, Switch } from 'react-native-paper'
import styles from './style'
import { FormComponentProps } from '@Types/global.types'
import TagItem from '@components/TagItem'
import { Controller } from 'react-hook-form'
import { SellerTypeEnum } from '@Types/supplier.types'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AnimatedInput from '@components/AnimatedInput'
import Animated, { FadeInLeft } from 'react-native-reanimated'
import { useGetAllSubCategoriesOfCategoryQuery } from '@services/redux/features/activities/activitiesApi'
import AppDropDownMultiSelect from '@components/basic/inputs/app_drop_down_multi_select'
import { DeliveryCompany } from '@Types/delivery.types'
import { useConfirmDialog } from '@components/ConfirmationDialog'
import BottomSheet from '@gorhom/bottom-sheet'
import BaseConfirmDialog from '@components/ConfirmationDialog/ConfirmationDialog'

const FormComponent = ({
  categoryDropdownRef,
  subcategoryDropdownRef,
  deliveryDropdownRef,
  activitiesData,
  control,
  errors,
  watch,
  tags,
  setTags,
  t,
  navigation,
  setValue,
  sellerType,
  categories,
  hasPersonalDelivery = false,
  deliveryCompanies,
  deleteDeliveryCompany,
  handleSubmit,
  loadingNext,
  resetField,
}: FormComponentProps) => {
  const withPersonalDelivery = watch('withPersonalDelivery')
  const deliveryCompanyIds = watch('deliveryCompanyIds')
  const [isSale, setIsSale] = useState(false)
  const [tagValue, setTagValue] = useState('')
  const categoryCode = watch('categoryCode')
  const { data: subCategories } = useGetAllSubCategoriesOfCategoryQuery(
    { code: categoryCode },
    { skip: !categoryCode }
  )
  const handleSalePress = () => {
    setIsSale((prev) => !prev)
  }

  const findActivityByValue = (
    data: { label: string; code: string }[],
    value: string
  ): any => {
    const activity = data?.find((item) => item.code === value)
    return activity
  }

  const removeTag = (tags: string[], indexToRemove: number) => {
    const newTags = [...tags]
    if (indexToRemove >= 0 && indexToRemove < newTags.length) {
      newTags.splice(indexToRemove, 1)
    }
    setTags(newTags)
  }

  const handleChangeText = (value: string) => {
    if (value.includes(' ')) {
      const trimmedValue = value.replace(/\s+/g, '')
      // const trimmedValue = value.trim()
      if (trimmedValue !== '' && trimmedValue.length >= 2) {
        setTags((prevTags) => [...prevTags, trimmedValue])
        setTagValue('')
      }
    } else {
      setTagValue(value)
    }
  }
  const getButtonTextCategory = (
    selectedItem: { id: string; label: string } | null,
    value: any
  ) => {
    if (selectedItem) {
      return selectedItem.label
    }
    if (value) {
      const activity = activitiesData && findActivityByValue(activitiesData, value)
      return activity ? activity.label : ''
    }
    return t('seller_offers.category') + ' *'
  }
  const getSubCategoryText = (
    selectedItem: { id: string; label: string } | null,
    value: any,
    subCategory: any
  ) => {
    if (selectedItem) {
      return selectedItem.label
    }
    if (value && subCategory) {
      const activity = findActivityByValue(subCategory, value)
      return activity ? activity.label : ''
    }
    return t('seller_offers.sub_category') + ' *'
  }
  const [isOpenSwitch, setIsOpenSwitch] = useState(withPersonalDelivery)
  const isSwitchOnLiv = isOpenSwitch || withPersonalDelivery || deliveryCompanyIds?.length > 0
  useEffect(() => {
    if (!isOpenSwitch) {
      setIsOpenSwitch((withPersonalDelivery || deliveryCompanyIds?.length > 0) ?? false)
    }
  }, [withPersonalDelivery, deliveryCompanyIds])
  const onChangeSwitch = () => {
    if (!isOpenSwitch) {
      setIsOpenSwitch(withPersonalDelivery ? false : !isOpenSwitch)
      return
    }
    withPersonalDelivery || deliveryCompanyIds?.length > 0
      ? openDialog()
      : setIsOpenSwitch(false)
  }
  const bottomSheetRef = useRef<BottomSheet>(null)
  const { closeDialog, openDialog } = useConfirmDialog({ bottomSheetRef })
  const closeDeliverySwitch = () => {
    setIsOpenSwitch(false)
    setValue('deliveryCompanyIds', [], {
      shouldValidate: true,
      shouldDirty: true,
    })
    setValue('withPersonalDelivery', false, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }
  return (
    <>
      <View style={styles.formContainer}>
        <AnimatedInput timer={100}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                containerStyle={errors?.title ? { borderColor: colors.notificationColor } : {}}
                onChangeText={(value) => onChange(value)}
                inputProps={{
                  onBlur: () => {
                    const trimmedValue = value?.trimEnd()
                    setValue('title', trimmedValue)
                  },
                  value: value?.trimStart(),
                  placeholder: t('seller_offers.offer_title') + ' *',
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            )}
            name="title"
            rules={{ required: true }}
          />
        </AnimatedInput>
        {errors?.title && (
          <Body.B14 color={colors.notificationColor} text={errors?.title?.message} />
        )}
        <AnimatedInput timer={200}>
          <Controller
            name="categoryCode"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppDropDownSelect
                error={errors.categoryCode}
                ref={categoryDropdownRef}
                data={sellerType === SellerTypeEnum.PARTICULAR ? categories : activitiesData}
                onSelect={(selectedItem: any) => {
                  onChange(selectedItem.code)
                  resetField('subCategoryCode')
                  subcategoryDropdownRef.current?.reset()
                }}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem?.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item?.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    text={getButtonTextCategory(selectedItem, value)}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={[
                      styles.dropdownCustomButtonTextStyle,
                      (selectedItem || value) && { color: colors.drak },
                    ]}
                    onPress={() => {
                      categoryDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              />
            )}
          />
        </AnimatedInput>
        {errors?.categoryCode && (
          <Body.B14 color={colors.notificationColor} text={errors?.categoryCode?.message} />
        )}
        <AnimatedInput timer={300}>
          <Controller
            name="subCategoryCode"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppDropDownSelect
                error={errors.subCategoryCode}
                ref={subcategoryDropdownRef}
                data={subCategories}
                onSelect={(selectedItem) => {
                  onChange(selectedItem.code)
                }}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem?.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item?.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    text={getSubCategoryText(selectedItem, value, subCategories)}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={[
                      styles.dropdownCustomButtonTextStyle,
                      (selectedItem || value) && { color: colors.drak },
                    ]}
                    onPress={() => {
                      subcategoryDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              />
            )}
          />
        </AnimatedInput>

        {errors?.subCategoryCode && (
          <Body.B14 color={colors.notificationColor} text={errors?.subCategoryCode?.message} />
        )}
        <AnimatedInput timer={400}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                textAlignVertical="top"
                containerStyle={
                  errors?.description ? { borderColor: colors.notificationColor } : {}
                }
                onChangeText={(value) => onChange(value)}
                multiline={true}
                numberOfLines={5}
                inputProps={{
                  onBlur: () => {
                    const trimmedValue = value?.trimEnd()
                    setValue('description', trimmedValue)
                  },
                  value: value?.trimStart(),
                  placeholder: t('seller_offers.description'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            )}
            name="description"
            rules={{ required: false }}
          />
        </AnimatedInput>

        {errors?.description && (
          <Body.B14 color={colors.notificationColor} text={errors?.description?.message} />
        )}
        <View style={styles.gap20}>
          <AnimatedInput timer={500}>
            <AppTextInput
              editable={tags.length < 5}
              onChangeText={handleChangeText}
              value={tagValue}
              inputProps={{
                placeholder: t('seller_offers.tag'),
                placeholderTextColor: colors.goodBlack,
              }}
            />
            <Body.B12
              style={{ marginTop: 5 }}
              color={colors.goodBlack}
              text={t('seller_offers.tag_helper')}
            />
          </AnimatedInput>

          {tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {tags?.map((value, index) => (
                <Animated.View
                  key={value}
                  entering={FadeInLeft.delay(100 * index)
                    .duration(700)
                    .springify()
                    .damping(100)}
                >
                  <TagItem
                    key={value}
                    tags={tags}
                    value={value}
                    index={index}
                    removeTag={removeTag}
                  />
                </Animated.View>
              ))}
            </View>
          )}
        </View>
        <View style={{ gap: isSale ? 20 : 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                containerStyle={errors?.price ? { borderColor: colors.notificationColor } : {}}
                keyboardType="numeric"
                onChangeText={(value) => {
                  value = value.toString().replace(/\D/g, '')
                  onChange(value)
                }}
                value={value?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                RightIcon={
                  <View style={{ paddingRight: 10 }}>
                    <Body.B14 text={t('common.DA')} />
                  </View>
                }
                inputProps={{
                  placeholder: t('seller_offers.offer_price') + ' *',
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            )}
            name="price"
            rules={{ required: true }}
          />
          {errors?.price && (
            <Body.B14 color={colors.notificationColor} text={errors?.price?.message} />
          )}
          {isSale && (
            <View>
              <Controller
                name="discount"
                rules={{ required: false }}
                control={control}
                render={({ field: { onChange, value } }) => (
                  <AppTextInput
                    containerStyle={
                      errors?.price ? { borderColor: colors.notificationColor } : {}
                    }
                    keyboardType="numeric"
                    onChangeText={(value) => {
                      value = value.toString().replace(/\D/g, '')
                      onChange(value)
                    }}
                    value={value?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                    RightIcon={
                      <View style={{ paddingRight: 10 }}>
                        <Body.B14 text={t('common.DA')} />
                      </View>
                    }
                    inputProps={{
                      placeholder: t('seller_offers.price_after_promo'),
                      placeholderTextColor: colors.goodBlack,
                    }}
                  />
                )}
              />
              {errors?.discount && (
                <Body.B14
                  color={colors.notificationColor}
                  text={t(errors?.discount?.message)}
                />
              )}
              <Pressable style={styles.removeIcon} onPress={handleSalePress}>
                <X size={15} color={colors.white} />
              </Pressable>
            </View>
          )}
          {!isSale && (
            <TouchableOpacity onPress={handleSalePress}>
              <Body.B13
                text={t('seller_offers.add_promo')}
                color={colors.purpleColor}
                fontWeight={'SemiBold'}
              />
            </TouchableOpacity>
          )}
        </View>
        {/* <View style={{ gap: 10 }}> */}
        {/* <View style={styles.switchContainer}>
          <Body.B14
            text={t('seller_offers.devis')}
            color={colors.goodBlack}
            fontWeight={'Bold'}
          />
          <Switch
            color={colors.primary}
            value={isSwitchOnDevis}
            onValueChange={onToggleSwitchDevis}
          />
        </View> */}
        {/* {isSwitchOnDevis && (
          <Controller
            name="devisCondition"
            rules={{ required: false }}
            control={control}
            render={({ field: { onChange, value } }) => (
              <AppTextInput
                textAlignVertical="top"
                onChangeText={(value) => onChange(value)}
                value={value}
                multiline={true}
                numberOfLines={4}
                inputProps={{
                  placeholder: t('seller_offers.condition_devis'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            )}
          />
        )} */}
        {/* </View> */}
        <View style={{ gap: 10 }}>
          <View style={styles.switchContainer}>
            <Body.B14
              text={t('seller_offers.delivery')}
              color={colors.goodBlack}
              fontWeight={'Bold'}
            />
            <Switch
              color={colors.primary}
              value={isOpenSwitch}
              onValueChange={onChangeSwitch}
            />
          </View>
          {isSwitchOnLiv && isOpenSwitch && (
            <View style={{ gap: 10 }}>
              {deliveryCompanies?.length > 0 && (
                <Controller
                  name="deliveryCompanyIds"
                  control={control}
                  render={({ field }) => (
                    <AppDropDownMultiSelect
                      ref={deliveryDropdownRef}
                      data={deliveryCompanies}
                      disabled={withPersonalDelivery}
                      extraStyles={[withPersonalDelivery && { borderColor: colors.disabled }]}
                      selectedItems={field.value || []}
                      onSelect={(selectedItems, selectedItem) => {
                        if (selectedItem.isSelected) {
                          deleteDeliveryCompany(selectedItem.id)
                        }
                        const selectedItemsIds = selectedItems.map(
                          (item: DeliveryCompany) => item.id
                        )
                        setValue('deliveryCompanyIds', selectedItemsIds, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }}
                      rowTextForSelection={(item: DeliveryCompany) => item.designation}
                      renderCustomizedButtonChild={(selectedItems: DeliveryCompany[]) => (
                        <AppButton
                          text={
                            deliveryCompanyIds &&
                            selectedItems.length > 0 &&
                            !withPersonalDelivery
                              ? `${selectedItems.map((delivery) => delivery.designation).join(', ')}`
                              : `${t('delivery.delivery_company')} *`
                          }
                          style={styles.dropdownCustomButtonStyle}
                          textStyle={[
                            styles.dropdownCustomButtonTextStyle,
                            selectedItems.length && { color: colors.goodDark },
                            withPersonalDelivery && { color: colors.disabled },
                          ]}
                          onPress={() => {
                            !withPersonalDelivery &&
                              deliveryDropdownRef.current?.openDropdown()
                          }}
                          icon={<Truck size={25} color={colors.inputPlaceHolder} />}
                        />
                      )}
                    />
                  )}
                />
              )}
              <Controller
                name="withPersonalDelivery"
                control={control}
                render={({ field }) => (
                  <Pressable
                    onPress={() => {
                      if (hasPersonalDelivery) {
                        if (!field.value) {
                          setValue('deliveryCompanyIds', [], {
                            shouldValidate: true,
                            shouldDirty: true,
                          })
                          resetField('deliveryCompanyIds')
                        }
                        setValue('withPersonalDelivery', !field.value, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                    }}
                    style={styles.radioItem}
                  >
                    <Checkbox.Android
                      disabled={!hasPersonalDelivery}
                      color={colors.mainColor}
                      status={field.value ? 'checked' : 'unchecked'}
                    />
                    <Body.B16
                      style={{
                        ...(field.value && { fontWeight: '700' },
                        !hasPersonalDelivery && { color: colors.disabled }),
                      }}
                      text={t('delivery.personal_delivery')}
                    />
                  </Pressable>
                )}
              />

              <AppButton
                text={t('delivery.add_means_delivery')}
                onPress={() =>
                  navigation.navigate('Delivery', {
                    save: true,
                  })
                }
                backgroundColor={colors.secondary}
                style={styles.outlineButton}
                textStyle={styles.outlineButtonText}
              />
            </View>
          )}
          <PrimaryButton
            style={{ marginTop: 10 }}
            // disabled={dirty ? !isValid : true}
            loading={loadingNext}
            onPress={handleSubmit}
            text={t('common.next')}
          />
        </View>
      </View>
      <BaseConfirmDialog
        bottomSheetRef={bottomSheetRef}
        onClose={closeDialog}
        onConfirm={closeDeliverySwitch}
      />
    </>
  )
}

export default FormComponent
