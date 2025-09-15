import { View, TouchableOpacity } from 'react-native'
import { DataTable } from 'react-native-paper'
import { Trash2 } from 'lucide-react-native'
import Body from '@components/Text/Body'
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { Control, Controller, FieldArrayWithId, FieldErrors } from 'react-hook-form'
import { WilayasRes } from '@Types/wilaya.types'
import { t } from 'i18next'
import styles from '../style'

interface RowProps {
  fields: FieldArrayWithId<
    {
      deliveries?:
        | {
            id?: string | undefined
            personalId?: string
            wilayaId: string
            price: number
            deliveryTime: number
          }[]
        | undefined
      wilayaIds: (string | undefined)[]
    },
    'deliveries',
    'id'
  >[]
  wilayasData: WilayasRes[]
  control: Control<
    {
      deliveries?:
        | {
            id?: string | undefined
            personalId?: string
            wilayaId: string
            price: number
            deliveryTime: number
          }[]
        | undefined
      wilayaIds: (string | undefined)[]
    },
    any
  >
  errors?: FieldErrors<{
    deliveries?:
      | {
          id?: string | undefined
          personalId?: string
          wilayaId: string
          price: number
          deliveryTime: number
        }[]
      | undefined
    wilayaIds: (string | undefined)[]
  }>
  isActive?: boolean
  editMode?: boolean
  deleteOneRow: (id: string) => Promise<void>
  deleteOneRowByIndex: (id: number) => void
  isLangAr?: boolean
}
export const renderRow = ({
  fields,
  control,
  wilayasData,
  errors,
  isActive = true,
  editMode = false,
  isLangAr = false,
  deleteOneRow,
  deleteOneRowByIndex,
}: RowProps) => {
  return (
    <>
      {fields.map((field, idx: number) => (
        <DataTable.Row key={field.id} style={{ paddingVertical: 12, height: 80 }}>
          <DataTable.Cell style={{ paddingRight: 10, flexWrap: 'wrap' }}>
            <Controller
              name={`deliveries.${idx}.wilayaId`}
              control={control}
              render={({ field }) => (
                <Body.B14
                  text={
                    isLangAr
                      ? wilayasData.find((wilaya: WilayasRes) => wilaya.id === field.value)
                          ?.nameAr
                      : wilayasData.find((wilaya: WilayasRes) => wilaya.id === field.value)
                          ?.name
                  }
                  color={colors.goodBlack}
                  style={{ textAlign: 'left', width: '100%' }}
                />
              )}
            />
          </DataTable.Cell>
          <DataTable.Cell>
            <View>
              <Controller
                name={`deliveries.${idx}.price`}
                control={control}
                render={({ field }) => (
                  <AppTextInput
                    {...field}
                    keyboardType="numeric"
                    editable={isActive}
                    containerStyle={
                      errors?.deliveries && errors?.deliveries[idx]?.price
                        ? { width: 80, borderColor: colors.notificationColor }
                        : { width: 80 }
                    }
                    inputStyle={styles.inputText}
                    onChangeText={(value) => field.onChange(value.replace(/[^0-9]/g, ''))}
                    value={String(field.value)}
                    inputProps={{
                      onBlur: () => field.onChange(field.value?.toString()?.trim()),
                      placeholder: t('common.prix'),
                      placeholderTextColor: colors.inputPlaceHolder,
                    }}
                    RightIcon={
                      !field.value ? (
                        <Body.B10 text={t('common.DA')} color={colors.goodBlack} />
                      ) : undefined
                    }
                  />
                )}
              />
              {errors?.deliveries && errors?.deliveries[idx]?.price?.message && (
                <Body.B10
                  color={colors.notificationColor}
                  text={errors?.deliveries[idx]?.price?.message ?? 'usernameError'}
                />
              )}
            </View>
          </DataTable.Cell>
          <DataTable.Cell style={{ paddingLeft: 10 }}>
            <View>
              <Controller
                name={`deliveries.${idx}.deliveryTime`}
                control={control}
                render={({ field }) => (
                  <AppTextInput
                    {...field}
                    keyboardType="numeric"
                    editable={isActive}
                    containerStyle={
                      errors?.deliveries && errors.deliveries[idx]?.deliveryTime
                        ? { width: 80, borderColor: colors.notificationColor }
                        : { width: 80 }
                    }
                    inputStyle={styles.inputText}
                    onChangeText={(value) => field.onChange(value)}
                    value={String(field.value)}
                    inputProps={{
                      onBlur: () => field.onChange(field.value?.toString()?.trim()),
                      placeholder: t('delivery.day') + '*',
                      placeholderTextColor: colors.inputPlaceHolder,
                    }}
                    RightIcon={<Body.B10 text={t('delivery.day')} color={colors.goodBlack} />}
                  />
                )}
              />
              {errors?.deliveries && errors?.deliveries[idx]?.deliveryTime && (
                <Body.B10
                  color={colors.notificationColor}
                  text={errors?.deliveries[idx]?.deliveryTime?.message ?? 'usernameError'}
                />
              )}
            </View>
          </DataTable.Cell>
          {editMode && (
            <DataTable.Cell style={{ width: 40 }}>
              <TouchableOpacity
                style={{ marginHorizontal: 15 }}
                onPress={() =>
                  field?.personalId
                    ? deleteOneRow(field?.personalId)
                    : deleteOneRowByIndex(idx)
                }
              >
                <Trash2 size={25} strokeWidth={1.5} color={colors.hot_red} />
              </TouchableOpacity>
            </DataTable.Cell>
          )}
        </DataTable.Row>
      ))}
    </>
  )
}
