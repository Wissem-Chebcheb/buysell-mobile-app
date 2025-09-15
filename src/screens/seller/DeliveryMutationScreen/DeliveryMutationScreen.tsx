/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  View,
  ScrollView,
  Platform,
} from 'react-native'
import { Switch } from 'react-native-paper'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { SellerStackParamList } from '@Types/global.types'
import { DeliveryCompany } from '@Types/delivery.types'
import colors from '@config/colors'
import { Banknote, MapPin, Truck } from 'lucide-react-native'
import AppTextInput from '@components/basic/inputs/app_text_input'
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import Body from '@components/Text/Body'
import ConfirmationDialog from '@components/ConfirmationDialog'
import DynamicFormFields from './components/DynamicFormFields'
import DeliveryItem from '../DeliveryScreen/components/DeliveryItem'
import { Controller } from 'react-hook-form'
import useDeliveryMutationScreenPresenter from './DeliveryMutationScreen.presenter'
import { t } from 'i18next'
import styles from './style'

type DeliveryMutaionScreenNavigationProp = NavigationProp<
  SellerStackParamList,
  'DeliveryMutation'
>
type DeliveryMutaionScreenRouteProp = RouteProp<SellerStackParamList, 'DeliveryMutation'>
type Props = {
  navigation: DeliveryMutaionScreenNavigationProp
  route: DeliveryMutaionScreenRouteProp
}
type DeliveryMutationScreenProps = Readonly<Props>

export default function DeliveryMutationScreen({
  navigation,
  route,
}: DeliveryMutationScreenProps) {
  const deliveryId = route.params?.deliveryId

  const {
    loadingMutation,
    setValue,
    isValid,
    isDirty,
    control,
    errors,
    selectedCompany,
    sellerDto,
    wilayasData,
    communesData,
    selectedWilaya,
    selectedCommune,
    companiesData,
    companiesIsLoading,
    companiesIsSuccess,
    companyDropdownRef,
    wilayaDropdownRef,
    communeDropdownRef,
    bottomSheetRef,
    toggleBottomSheetRef,
    isLoading,
    isFetching,
    onSubmit,
    onDelete,
    toggleShowPassword,
    showPassword,
    isActive,
    pricing,
    sellerId,
    onToggleActived,
    openDialog,
    closeDialog,
    openToggleDialog,
    closeToggleDialog,
  } = useDeliveryMutationScreenPresenter({ navigation, deliveryId })

  const disabled = !isValid || !isDirty

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.DeliveyMutationScreen}
    >
      <View style={{ height: 5, backgroundColor: colors.backgroundColor }} />
      <ScrollView style={{ flex: 1, height: '100%' }}>
        <View style={{ flex: 1 }}>
          {isLoading || isFetching ? (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIndicator color={colors.primary} size={50} />
            </View>
          ) : (
            <View style={styles.inputsContainer}>
              {deliveryId && (
                <View style={styles.switchContainer}>
                  <Body.B16
                    text={t('delivery.use_this_courier')}
                    color={colors.goodBlack}
                    fontWeight={'Bold'}
                  />
                  <Switch
                    color={colors.primary}
                    value={isActive}
                    onValueChange={openToggleDialog}
                  />
                </View>
              )}
              {companiesIsLoading ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                companiesIsSuccess &&
                companiesData && (
                  <Controller
                    name="deliveryCompanyId"
                    control={control}
                    render={({ field }) => (
                      <AppDropDownSelect
                        ref={companyDropdownRef}
                        disabled={!!(isActive || deliveryId)}
                        data={companiesData}
                        onSelect={(selectedItem: DeliveryCompany) => {
                          setValue('deliveryCompanyId', selectedItem.id, {
                            shouldValidate: true,
                            shouldDirty: true,
                          })
                        }}
                        buttonTextAfterSelection={(selectedItem: DeliveryCompany) => {
                          return selectedItem.id
                        }}
                        rowTextForSelection={(item: DeliveryCompany) => {
                          return item.designation
                        }}
                        renderCustomizedButtonChild={(
                          _selectedItem: DeliveryCompany,
                          _index
                        ) => (
                          <AppButton
                            text={
                              field.value || _selectedItem
                                ? field.value
                                  ? companiesData.find(
                                      (item: DeliveryCompany) => item.id === field.value
                                    )?.designation
                                  : _selectedItem.designation
                                : t('delivery.add_courier') + ' *'
                            }
                            style={{
                              ...styles.dropdownCustomButtonStyle,
                            }}
                            textStyle={[
                              styles.dropdownCustomButtonTextStyle,
                              (_selectedItem || field.value) && { color: colors.goodDark },
                            ]}
                            onPress={() => {
                              if (!isActive && !deliveryId) {
                                companyDropdownRef.current?.openDropdown()
                              }
                            }}
                            icon={<Truck size={25} color={colors.inputPlaceHolder} />}
                          />
                        )}
                      />
                    )}
                  />
                )
              )}
              {selectedCompany && (
                <>
                  <View>
                    <Controller
                      name="label"
                      control={control}
                      render={({ field }) => (
                        <AppTextInput
                          {...field}
                          containerStyle={
                            errors?.label ? { borderColor: colors.notificationColor } : {}
                          }
                          inputStyle={styles.inputText}
                          icon={<Truck size={25} color={colors.inputPlaceHolder} />}
                          onChangeText={(value) => field.onChange(value)}
                          value={field?.value}
                          editable={isActive || !deliveryId}
                          inputProps={{
                            onBlur: () => {
                              field.onChange(field?.value?.trim())
                            },
                            placeholder: t('delivery.name_delivery_optional'),
                            placeholderTextColor: colors.inputPlaceHolder,
                          }}
                        />
                      )}
                    />
                    {errors?.label && (
                      <Body.B12
                        color={colors.notificationColor}
                        text={errors?.label?.message ?? 'labelError'}
                      />
                    )}
                  </View>
                  <DynamicFormFields
                    control={control}
                    errors={errors}
                    isActive={isActive}
                    deliveryId={deliveryId}
                    showPassword={showPassword}
                    toggleShowPassword={toggleShowPassword}
                    createSellerDeliveryCompanyDto={sellerDto}
                  />
                  <View style={{ gap: 15 }}>
                    <Controller
                      name="wilayaId"
                      control={control}
                      render={({ field }) => (
                        <AppDropDownSelect
                          ref={wilayaDropdownRef}
                          disabled={!(isActive || !deliveryId)}
                          data={wilayasData}
                          onSelect={(selectedItem) => {
                            setValue('communeId', '', {
                              shouldValidate: true,
                              shouldDirty: true,
                            })
                            if (selectedWilaya === selectedItem.id)
                              setValue('wilayaId', '', {
                                shouldValidate: true,
                                shouldDirty: true,
                              })
                            else
                              setValue('wilayaId', selectedItem.id, {
                                shouldValidate: true,
                                shouldDirty: true,
                              })
                          }}
                          buttonTextAfterSelection={(selectedItem) => {
                            return selectedItem.id
                          }}
                          rowTextForSelection={(item) => {
                            return item.name
                          }}
                          renderCustomizedButtonChild={(_selectedItem, _index) => (
                            <AppButton
                              text={
                                (field.value || _selectedItem) && selectedWilaya
                                  ? field.value
                                    ? wilayasData.find((item) => item.id === field.value)?.name
                                    : _selectedItem.name
                                  : t('common.wilaya') + ' *'
                              }
                              style={{
                                ...styles.dropdownCustomButtonStyle,
                              }}
                              textStyle={[
                                styles.dropdownCustomButtonTextStyle,
                                (_selectedItem || field.value) && { color: colors.goodDark },
                              ]}
                              onPress={() => {
                                !!(isActive || !deliveryId) &&
                                  wilayaDropdownRef.current?.openDropdown()
                              }}
                              icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                            />
                          )}
                        />
                      )}
                    />
                    {communesData && (
                      <Controller
                        name="communeId"
                        control={control}
                        render={({ field }) => (
                          <AppDropDownSelect
                            ref={communeDropdownRef}
                            disabled={!(isActive || !deliveryId)}
                            data={communesData}
                            onSelect={(selectedItem) => {
                              if (field.value === selectedItem.id)
                                setValue('communeId', '', {
                                  shouldValidate: true,
                                  shouldDirty: true,
                                })
                              else
                                setValue('communeId', selectedItem.id, {
                                  shouldValidate: true,
                                  shouldDirty: true,
                                })
                            }}
                            buttonTextAfterSelection={(selectedItem) => {
                              return selectedItem.id
                            }}
                            rowTextForSelection={(item) => {
                              return item.name
                            }}
                            renderCustomizedButtonChild={(_selectedItem, _index) => (
                              <AppButton
                                text={
                                  (field.value || _selectedItem) && selectedCommune
                                    ? field.value
                                      ? communesData.find((item) => item.id === field.value)
                                          ?.name
                                      : _selectedItem.name
                                    : t('common.city') + ' *'
                                }
                                style={{
                                  ...styles.dropdownCustomButtonStyle,
                                }}
                                textStyle={[
                                  styles.dropdownCustomButtonTextStyle,
                                  (_selectedItem || field.value) && { color: colors.goodDark },
                                ]}
                                onPress={() => {
                                  if (!!(isActive || !deliveryId) && selectedWilaya)
                                    communeDropdownRef.current?.openDropdown()
                                }}
                                icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                              />
                            )}
                          />
                        )}
                      />
                    )}
                  </View>

                  {pricing && (
                    <DeliveryItem
                      name={t('delivery.rate_grid_by_wilaya')}
                      icon={<Banknote size={24} strokeWidth={1} color={colors.disabled} />}
                      isActive
                      style={{ borderColor: colors.disabled, marginTop: -25 }}
                      onPress={() =>
                        navigation.navigate('DeliveryPricing', {
                          companyId: selectedCompany,
                          sellerId,
                        })
                      }
                    />
                  )}
                </>
              )}
            </View>
          )}
        </View>
        {deliveryId && (
          <AppButton
            text={t('delivery.delete')}
            textStyle={{ color: colors.eliminatedRed }}
            style={styles.deleteButton}
            onPress={openDialog}
          />
        )}
        <AppButton
          text={t('delivery.save')}
          loading={loadingMutation}
          disabled={disabled}
          onPress={onSubmit}
          style={disabled ? styles.saveButtonDisabled : styles.saveButton}
          textStyle={disabled ? styles.saveButtonTextDisabled : styles.saveButtonText}
        />
      </ScrollView>
      <ConfirmationDialog
        title={t('delivery.delete_delivery_company')}
        text={t('delivery.confirm_delete_courier', {
          deliveryCompany: companiesData?.find(
            (item: DeliveryCompany) => item?.id === selectedCompany
          )?.designation,
        })}
        btnConfirmTxt={t('delivery.delete')}
        bottomSheetRef={bottomSheetRef}
        onClose={closeDialog}
        onConfirm={onDelete}
        redConfirm
      />
      <ConfirmationDialog
        title={
          !isActive ? t('delivery.enable_this_courier') : t('delivery.disable_this_courier')
        }
        text={t(
          isActive ? 'delivery.confirm_disable_courier' : 'delivery.confirm_enable_courier',
          {
            deliveryCompany: companiesData?.find(
              (item: DeliveryCompany) => item?.id === selectedCompany
            )?.designation,
          }
        )}
        btnConfirmTxt={!isActive ? t('delivery.enable') : t('delivery.disable')}
        bottomSheetRef={toggleBottomSheetRef}
        onClose={closeToggleDialog}
        onConfirm={onToggleActived}
        redConfirm
      />
    </KeyboardAvoidingView>
  )
}
