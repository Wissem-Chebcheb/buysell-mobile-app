import { Control, Controller, FieldErrors } from 'react-hook-form'
import { View, TouchableOpacity } from 'react-native'
import AppTextInput from '@components/basic/inputs/app_text_input'
import Body from '@components/Text/Body'
import { Eye, EyeOff, Lock, UserRound } from 'lucide-react-native'
import colors from '@config/colors'
import { t } from 'i18next'
import styles from '../style'

const fieldConfig = {
  accessToken: {
    placeholder: t('delivery.add_token') + ' *',
    icon: null,
  },
  accessKey: {
    placeholder: t('delivery.add_custom_key') + ' *',
    icon: null,
  },
  username: {
    placeholder: t('delivery.username') + ' *',
    icon: <UserRound size={25} color={colors.inputPlaceHolder} />,
  },
  password: {
    placeholder: t('delivery.password') + ' *',
    icon: <Lock size={25} color={colors.inputPlaceHolder} />,
    isPassword: true,
  },
}
export interface DynamicFormFieldsProps {
  control: Control<
    {
      label?: string | null | undefined
      deliveryCompanyId: string
      wilayaId: string
      communeId: string
      accessToken: string
      accessKey: string
      username: string
      password: string
    },
    any
  >
  errors: FieldErrors<{
    label?: string | null | undefined
    deliveryCompanyId: string
    wilayaId: string
    communeId: string
    accessToken: string
    accessKey: string
    username: string
    password: string
  }>
  isActive: boolean
  deliveryId?: string | null
  showPassword: boolean
  toggleShowPassword: () => void
  createSellerDeliveryCompanyDto: string[] // Liste des champs dynamiques
}
const DynamicFormFields = ({
  control,
  errors,
  isActive,
  deliveryId,
  showPassword,
  toggleShowPassword,
  createSellerDeliveryCompanyDto,
}: DynamicFormFieldsProps) => {
  return (
    <>
      {createSellerDeliveryCompanyDto.map((fieldName) => {
        if (!fieldConfig[fieldName]) return null

        const { placeholder, icon, isPassword } = fieldConfig[fieldName]

        return (
          <View key={fieldName}>
            <Controller
              name={fieldName}
              control={control}
              render={({ field }) => (
                <AppTextInput
                  {...field}
                  containerStyle={
                    errors?.[fieldName] ? { borderColor: colors.notificationColor } : {}
                  }
                  inputStyle={styles.inputText}
                  icon={icon}
                  RightIcon={
                    isPassword && (
                      <TouchableOpacity onPress={toggleShowPassword}>
                        {showPassword ? (
                          <Eye size={25} color={colors.inputPlaceHolder} />
                        ) : (
                          <EyeOff size={25} color={colors.inputPlaceHolder} />
                        )}
                      </TouchableOpacity>
                    )
                  }
                  onChangeText={(value) => field.onChange(value)}
                  value={field.value}
                  secureTextEntry={isPassword ? !showPassword : false}
                  editable={isActive || !deliveryId}
                  inputProps={{
                    onBlur: () => field.onChange(field.value?.trim()),
                    placeholder,
                    placeholderTextColor: colors.inputPlaceHolder,
                  }}
                />
              )}
            />
            {errors?.[fieldName] && (
              <Body.B12
                color={colors.notificationColor}
                text={errors?.[fieldName]?.message ?? `${fieldName}Error`}
              />
            )}
          </View>
        )
      })}
    </>
  )
}

export default DynamicFormFields
