import React, { ChangeEvent, FC, SetStateAction } from 'react'
import { ScrollView, Text, View, ActivityIndicator } from 'react-native'
import styles from './style'
import Animated from 'react-native-reanimated'
import stylesHeader from '@components/view_heading/style'
import AppTextInput from '@components/basic/inputs/app_text_input'
import Ionicons from 'react-native-vector-icons/Ionicons'
import colors from '@config/colors'
import { UserFormValues } from '@Types/auth.types'
import { FormikErrors, FormikTouched } from 'formik'
import i18next, { t } from 'i18next'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import AppButton from '@components/basic/buttons/app_button'
import moment from 'moment'
import 'moment/dist/locale/de'
import 'moment/locale/fr'
import AntDesign from 'react-native-vector-icons/AntDesign'
import RadioIconButton from '@components/basic/buttons/radio_icon_button'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import { useFormUserPresenter } from './FormUser.Presenter'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import PhoneNumberInput from '@components/basic/inputs/phone_number_input'
import PrimaryButton from '@components/basic/buttons/primary_button'
import TipFooter from '@components/tip_footer'
import DatePicker from 'react-native-date-picker'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
interface Props {
  setValues: (
    values: SetStateAction<UserFormValues>,
    shouldValidate?: boolean
  ) => Promise<void> | Promise<FormikErrors<UserFormValues>>
  touched: FormikTouched<UserFormValues>
  errors: FormikErrors<UserFormValues>
  values: UserFormValues
  isLoading: boolean
  navigation: NavigationProp<ParamListBase>
  handleSubmit: (e?: React.FormEvent<HTMLFormElement>) => void
  handleChange: {
    (e: React.ChangeEvent<any>): void
    <T_1 = string | ChangeEvent<any>>(
      field: T_1
    ): T_1 extends React.ChangeEvent<any> ? void : (e: string | React.ChangeEvent<any>) => void
  }
  handleBlur: {
    (e: React.FocusEvent<any, Element>): void
    <T = any>(fieldOrEvent: T): T extends string ? (e: any) => void : void
  }
  isEdit?: boolean
  setFieldValue: (
    field: string,
    value: any,
    shouldValidate?: boolean
  ) => Promise<void> | Promise<FormikErrors<UserFormValues>>
}

const FormUser: FC<Props> = ({
  errors,
  touched,
  handleChange,
  handleBlur,
  setFieldValue,
  values,
  handleSubmit,
  isLoading,
  navigation,
  setValues,
  isEdit,
}) => {
  const {
    open,
    userState,
    communesData,
    communeDropdownRef,
    wilayaDropdownRef,
    setOpen,
    wilayasData,
    wilayasIsLoading,
    wilayasIsSuccess,
    communeSelected,
    wilayaSelected,
    isLangAr,
  } = useFormUserPresenter({ values })
  moment.locale('fr')
  return (
    <ScrollView
      contentContainerStyle={styles.UserInfoRegistration}
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.headerContainer}>
        {/* <ViewHeading text={} /> */}
        {!isEdit && (
          <Animated.Text style={stylesHeader.title}>
            {t('common.user_personal_information')}
          </Animated.Text>
        )}
        <View style={styles.inputsContainer}>
          <View>
            <AppTextInput
              editable={!isEdit}
              icon={
                <Ionicons
                  name="person-circle-outline"
                  size={28}
                  color={colors.inputPlaceHolder}
                />
              }
              error={touched.firstName && errors.firstName ? errors.firstName : undefined}
              inputProps={{
                onChangeText: handleChange('firstName'),
                onBlur: () => {
                  handleBlur('firstName')
                  const trimed = values.firstName?.trimEnd()
                  setFieldValue('firstName', trimed)
                },
                value: values.firstName?.trimStart(),
                placeholder: t('common.first_name') + ' *',
                placeholderTextColor: colors.goodBlack,
              }}
            />
          </View>
          <View>
            <AppTextInput
              editable={!isEdit}
              icon={
                <Ionicons
                  name="person-circle-outline"
                  size={28}
                  color={colors.inputPlaceHolder}
                />
              }
              error={touched.lastName && errors.lastName ? errors.lastName : undefined}
              inputProps={{
                onChangeText: handleChange('lastName'),
                onBlur: () => {
                  handleBlur('lastName')
                  const trimed = values.lastName?.trimEnd()
                  setFieldValue('lastName', trimed)
                },
                value: values.lastName?.trimStart(),
                placeholder: t('common.last_name') + ' *',
                placeholderTextColor: colors.goodBlack,
              }}
            />
          </View>
          <View>
            <AppTextInput
              editable={userState?.data?.email == undefined}
              icon={
                <MaterialIcons name="mail-outline" size={25} color={colors.inputPlaceHolder} />
              }
              error={touched.email && errors.email ? errors.email : undefined}
              inputProps={{
                onChangeText: handleChange('email'),
                onBlur: () => {
                  handleBlur('email')
                  const trimmedValue = values.email?.trimStart().trimEnd()
                  setFieldValue('email', trimmedValue)
                },
                value: values.email?.trimStart(),
                placeholder: t('common.email_address'),
                placeholderTextColor: colors.goodBlack,
              }}
            />
          </View>
          <View>
            <PhoneNumberInput
              // editable={!userState?.data?.phoneNumber?.trim()}
              inputProps={{
                placeholder: t('common.phone_number_placeholder'),
                keyboardType: 'phone-pad',
                maxLength: 10,
                onChangeText: handleChange('phoneNumber'),
                onBlur: handleBlur('phoneNumber'),
                value: values?.phoneNumber?.trim(),
              }}
              error={
                errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber : undefined
              }
            />
          </View>
          <View>
            <AppButton
              text={
                values.birthDay
                  ? moment(values.birthDay).format('DD/MM/YYYY')
                  : t('common.birth_date')
              }
              onPress={() => {
                setOpen(true)
              }}
              textStyle={styles.birthDateButtonText}
              style={styles.birthDateButton}
              icon={<AntDesign name="calendar" size={22} color={colors.inputPlaceHolder} />}
            />
          </View>
          <View style={styles.genderContainer}>
            <RadioIconButton
              styleContainer={{ backgroundColor: colors.white }}
              value={'male'}
              status={values.gender === 'male' ? 'checked' : 'unchecked'}
              onPress={() => {
                setFieldValue('gender', 'male')
              }}
              label={t('common.male')}
              icon={
                <SimpleLineIcons
                  name="user"
                  size={24}
                  color={values.gender === 'male' ? colors.primary : colors.inputPlaceHolder}
                />
              }
            />
            <RadioIconButton
              styleContainer={{ backgroundColor: colors.white }}
              value={'female'}
              status={values.gender === 'female' ? 'checked' : 'unchecked'}
              onPress={() => {
                setFieldValue('gender', 'female')
              }}
              label={t('common.female')}
              icon={
                <SimpleLineIcons
                  name="user-female"
                  size={24}
                  color={values.gender === 'female' ? colors.primary : colors.inputPlaceHolder}
                />
              }
            />
          </View>

          {wilayasIsLoading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            wilayasIsSuccess &&
            wilayasData && (
              <>
                <View>
                  <AppDropDownSelect
                    error={!!(touched.wilayaId && errors?.wilayaId)}
                    ref={wilayaDropdownRef}
                    data={wilayasData}
                    onSelect={(selectedItem: WilayasRes) => {
                      handleChange('wilayaId')(selectedItem.id)
                      setFieldValue('communeId', '')
                    }}
                    buttonTextAfterSelection={(selectedItem: WilayasRes) => {
                      return isLangAr ? selectedItem.nameAr : selectedItem.name
                    }}
                    rowTextForSelection={(item: WilayasRes) => {
                      return isLangAr ? item.nameAr : item.name
                    }}
                    renderCustomizedButtonChild={(selectedItem, index) => {
                      let displayText = 'Wilaya *'

                      if (selectedItem) {
                        displayText = isLangAr ? selectedItem.nameAr : selectedItem.name
                      } else if (wilayaSelected) {
                        displayText = isLangAr ? wilayaSelected.nameAr : wilayaSelected.name
                      }
                      return (
                        <AppButton
                          text={displayText}
                          style={styles.dropdownCustomButtonStyle}
                          textStyle={styles.dropdownCustomButtonTextStyle}
                          onPress={() => {
                            wilayaDropdownRef.current?.openDropdown()
                          }}
                          icon={
                            <Ionicons
                              name="location-outline"
                              size={28}
                              color={colors.inputPlaceHolder}
                            />
                          }
                        />
                      )
                    }}
                  />
                </View>
                <View style={{ marginTop: -10 }}>
                  <AppDropDownSelect
                    error={!!(touched.communeId && errors?.communeId)}
                    ref={communeDropdownRef}
                    data={communesData ?? []}
                    onSelect={(selectedItem: CommunesRes, index) => {
                      handleChange('communeId')(selectedItem.id)
                    }}
                    buttonTextAfterSelection={(selectedItem: CommunesRes) => {
                      return isLangAr ? selectedItem.nameAr : selectedItem.name
                    }}
                    rowTextForSelection={(item: CommunesRes) => {
                      return isLangAr ? item.nameAr : item.name
                    }}
                    renderCustomizedButtonChild={(selectedItem: CommunesRes, index) => {
                      let displayText = 'Commune *'

                      if (selectedItem) {
                        displayText = isLangAr ? selectedItem.nameAr : selectedItem.name
                      } else if (communeSelected) {
                        displayText = isLangAr ? communeSelected.nameAr : communeSelected.name
                      }
                      return (
                        <AppButton
                          text={displayText}
                          style={styles.dropdownCustomButtonStyle}
                          textStyle={styles.dropdownCustomButtonTextStyle}
                          onPress={() => {
                            communeDropdownRef.current?.openDropdown()
                          }}
                          icon={
                            <Ionicons
                              name="location-outline"
                              size={28}
                              color={colors.inputPlaceHolder}
                            />
                          }
                        />
                      )
                    }}
                  />
                </View>
              </>
            )
          )}
        </View>
      </View>
      <View style={styles.footContainer}>
        {isLoading ? (
          <ActivityIndicator color={colors.primary} size={30} />
        ) : (
          <PrimaryButton
            // disabled={dirty ? !isValid : true}
            text={t('common.next')}
            onPress={handleSubmit}
          />
        )}
        <Text style={styles.tipContainer}>
          <TipFooter
            tipText={t('common.accept_conditions')}
            action={{
              text: t('common.terms_conditions') + ' ',
              onPress: () => {
                navigation.navigate('TermCondition')
              },
            }}
          />
          <TipFooter
            tipText={t('common.and') + ' '}
            action={{
              text: t('common.confidentiality_terms'),
              onPress: () => {
                navigation.navigate('TermCondition')
              },
            }}
          />
        </Text>
      </View>
      <DatePicker
        modal
        open={open}
        locale={i18next.language}
        mode="date"
        title={t('common.select_date')}
        minimumDate={new Date(1900, 1, 1)}
        maximumDate={new Date(2010, 11, 31)}
        date={values.birthDay ?? new Date(2010, 11, 31)}
        onConfirm={(date) => {
          setOpen(false)
          setFieldValue('birthDay', date)
        }}
        // title={"Choisir une date"}
        cancelText={t('delivery.cancel')}
        confirmText={t('common.Confirmer')}
        onDateChange={(date) => {
          setOpen(false)
          setFieldValue('birthDay', date)
        }}
        onCancel={() => {
          setOpen(false)
        }}
      />
    </ScrollView>
  )
}

export default FormUser
