/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  View,
  ScrollView,
  Platform,
  TouchableOpacity,
} from 'react-native'
import { DataTable, Switch } from 'react-native-paper'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { SellerStackParamList } from '@Types/global.types'
import { WilayasRes } from '@Types/wilaya.types'
import colors from '@config/colors'
import { Download, MapPin } from 'lucide-react-native'
import AppDropDownMultiSelect from '@components/basic/inputs/app_drop_down_multi_select'
import AppButton from '@components/basic/buttons/app_button'
import ConfirmationDialog from '@components/ConfirmationDialog'
import Body from '@components/Text/Body'
import { Controller } from 'react-hook-form'
import useDeliveryPersonalMutationScreenPresenter from './DeliveryPersonalMutationScreen.presenter'
import { renderRow } from './renders/renders'
import { t } from 'i18next'
import styles from './style'
import i18n from '@i18n/i18n.config'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { exit } from '@utils/general'
type DeliveryMutaionScreenNavigationProp = NavigationProp<
  SellerStackParamList,
  'DeliveryPersonalMutation'
>
type DeliveryPersonalMutationScreenRouteProp = RouteProp<
  SellerStackParamList,
  'DeliveryPersonalMutation'
>

type Props = {
  navigation: DeliveryMutaionScreenNavigationProp
  route: DeliveryPersonalMutationScreenRouteProp
}
type DeliveryPersonalMutationScreenProps = Readonly<Props>

export default function DeliveryPersonalMutationScreen({
  navigation,
  route,
}: DeliveryPersonalMutationScreenProps) {
  const deliveryId = route.params?.deliveryId

  const {
    loadingMutation,
    setValue,
    isValid,
    isDirty,
    control,
    errors,
    deliveriesFieldArray,
    selectedWilayas,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    wilayaDropdownRef,
    bottomSheetRef,
    toggleBottomSheetRef,
    snapPointDelete,
    isLoading,
    isFetching,
    isActive,
    onToggleActived,
    openToggleDialog,
    closeToggleDialog,
    openDialog,
    closeDialog,
    deleteOneRow,
    onDelete,
    onSubmit,
  } = useDeliveryPersonalMutationScreenPresenter({ navigation, deliveryId })

  const disabled = !isValid || !isDirty

  if (isLoading || isFetching)
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={colors.primary} size={50} />
    </View>
  const isLangAr = i18n.language === 'ar'
  return (
    <KeyboardAvoidingView
      keyboardVerticalOffset={1500}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.DeliveyMutationScreen}
    >
      <KeyboardAwareScrollView style={{ flex: 1 }}>
        <View style={{ height: 5, backgroundColor: colors.backgroundColor }} />
        <View style={styles.inputsContainer}>
          {deliveryId && (
            <View style={styles.switchContainer}>
              <Body.B16
                text={t('delivery.use_my_personal_delivery')}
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
          {wilayasIsLoading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            wilayasIsSuccess &&
            wilayasData && (
              <Controller
                name="wilayaIds"
                control={control}
                render={({ field }) => (
                  <AppDropDownMultiSelect
                    ref={wilayaDropdownRef}
                    disabled={!isActive && !!deliveryId}
                    data={wilayasData}
                    selectedItems={field.value || []}
                    onSelect={(selectedItems, selectedItem, selectedIndex) => {
                      const selectedItemsIds = selectedItems.map((item: WilayasRes) => item.id)
                      setValue('wilayaIds', selectedItemsIds, {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                      if (selectedItem?.isSelected) {
                        deliveriesFieldArray.remove(selectedIndex)
                        // deliveryId && deleteOneRow(selectedItem.id)
                      } else {
                        deliveriesFieldArray.append({
                          wilayaId: selectedItem.id,
                          price: 0,
                          deliveryTime: 1,
                        })
                      }
                    }}
                    rowTextForSelection={(item: WilayasRes) =>
                      isLangAr ? item.nameAr : item.name
                    }
                    renderCustomizedButtonChild={(selectedItems: WilayasRes[]) => (
                      <AppButton
                        text={
                          selectedItems.length > 0
                            ? `${selectedItems.map((wilaya) => (isLangAr ? wilaya.nameAr : wilaya.name)).join(', ')}`
                            : `${t('common.wilaya')} *`
                        }
                        style={styles.dropdownCustomButtonStyle}
                        textStyle={[
                          styles.dropdownCustomButtonTextStyle,
                          selectedItems.length && { color: colors.goodDark },
                        ]}
                        onPress={() => {
                          if (isActive || !deliveryId)
                            wilayaDropdownRef.current?.openDropdown()
                        }}
                        icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                      />
                    )}
                  />
                )}
              />
            )
          )}
          <View style={styles.header}>
            <Body.B16 text={t('delivery.rates')} fontWeight={'Bold'} />
            {selectedWilayas && (
              // TODO : remove display 'none' when pdf is ready
              <TouchableOpacity
                style={{ display: 'none', flexDirection: 'row', gap: 5, alignItems: 'center' }}
                onPress={() => {}}
              >
                <Body.B14
                  text={t('delivery.download_pdf')}
                  color={colors.purpleColor}
                  fontWeight={'Bold'}
                />
                <Download size={25} strokeWidth={1.5} color={colors.purpleColor} />
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View>
          {selectedWilayas ? (
            <DataTable
              style={{
                flex: 1,
                borderTopColor: colors.disabled,
                marginTop: 20,
              }}
            >
              <View style={{ backgroundColor: colors.backgroundColor }}></View>
              <DataTable.Header style={{ paddingVertical: 5 }}>
                <DataTable.Title>
                  <Body.B13 text={t('common.wilaya')} color={colors.disabled} />
                </DataTable.Title>
                <DataTable.Title>
                  <Body.B13 text={t('delivery.home')} color={colors.disabled} />
                </DataTable.Title>
                <DataTable.Title>
                  <Body.B13 text={t('ETA')} color={colors.disabled} />
                </DataTable.Title>
                {deliveryId && (
                  <DataTable.Title>
                    <Body.B13 text={t('action')} color={colors.disabled} />
                  </DataTable.Title>
                )}
              </DataTable.Header>
              {/* ROWS */}
              <ScrollView style={{ flex: 1, height: '100%', width: '100%' }}>
                {renderRow({
                  fields: deliveriesFieldArray.fields,
                  wilayasData,
                  control,
                  errors,
                  isActive,
                  editMode: !!deliveryId,
                  deleteOneRow,
                  deleteOneRowByIndex: deliveriesFieldArray.remove,
                  isLangAr,
                })}
              </ScrollView>
            </DataTable>
          ) : (
            <Body.B14
              color={colors.disabled}
              textAlign="center"
              style={{ padding: 25 }}
              text={t('delivery.add_cities_for_rates')}
            />
          )}
        </View>
        <View style={{ flex: 1 }}>
          <AppButton
            text={deliveryId ? t('delivery.delete') : t('delivery.cancel')}
            textStyle={{ color: colors.eliminatedRed }}
            style={styles.deleteButton}
            onPress={() => (deliveryId ? openDialog() : exit(navigation))}
          />
          <AppButton
            text={t('delivery.save')}
            loading={loadingMutation}
            disabled={disabled || !isActive}
            onPress={onSubmit}
            style={disabled || !isActive ? styles.saveButtonDisabled : styles.saveButton}
            textStyle={
              disabled || !isActive ? styles.saveButtonTextDisabled : styles.saveButtonText
            }
          />
        </View>
      </KeyboardAwareScrollView>
      <ConfirmationDialog
        title={
          !isActive
            ? t('delivery.enable_personal_delivery_title')
            : t('delivery.disable_personal_delivery_title')
        }
        text={t(
          isActive ? 'delivery.disable_personal_delivery' : 'delivery.enable_personal_delivery'
        )}
        btnConfirmTxt={!isActive ? t('delivery.enable') : t('delivery.disable')}
        bottomSheetRef={toggleBottomSheetRef}
        onClose={closeToggleDialog}
        onConfirm={onToggleActived}
        redConfirm
      />
      <ConfirmationDialog
        title={t('delivery.delete_personal_delivery')}
        text={t('delivery.delete_personal_delivery_text')}
        btnConfirmTxt={t('delivery.delete')}
        bottomSheetRef={bottomSheetRef}
        snapPoints={snapPointDelete}
        onClose={closeDialog}
        onConfirm={onDelete}
        redConfirm
      />
    </KeyboardAvoidingView>
  )
}
