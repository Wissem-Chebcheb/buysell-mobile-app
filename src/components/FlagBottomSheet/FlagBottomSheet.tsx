import BottomSheet from '@gorhom/bottom-sheet'
import React, { useMemo, useState } from 'react'
import { RadioButton } from 'react-native-paper'
import styles from './style'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import { Pressable, View } from 'react-native'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { FlagProps } from '@screens/seller/ViewOffreScreen/ViewOffreScreen.presenter'
import { FlagValues } from '@Types/global.types'
import AppTextInput from '@components/basic/inputs/app_text_input'
import i18next, { t } from 'i18next'
import { useCreateReclamationReportMutation } from '@services/redux/features/reclamationReport/reclamationReportApi'
import Toast from 'react-native-toast-message'
import { logError } from '@utils/firebase'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import CustomBottomSheet from '@components/CustomBottomSheet'

interface SortProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  setChecked: React.Dispatch<React.SetStateAction<FlagProps>>
  checked: FlagProps
  snapPoints: any
  reportStore?: boolean
  onCloseStore?: () => void
}
export const FlagBottomSheet: React.FC<SortProps> = ({
  bottomSheetRef,
  setChecked,
  checked,
  snapPoints,
  onCloseStore,
  reportStore,
}) => {
  const [createReclamationReport, { isLoading }] = useCreateReclamationReportMutation({})
  const [content, setContent] = useState<string>('')
  const [errorContent, setErrorContent] = useState(false)
  const ListRadios = useMemo(
    () => [
      {
        value: FlagValues.FLAG1,
        label: t('seller_offers.flag1'),
      },
      {
        value: FlagValues.FLAG2,
        label: t('seller_offers.flag2'),
      },
      {
        value: FlagValues.FLAG3,
        label: t('seller_offers.flag3'),
      },
      {
        value: FlagValues.FLAG4,
        label: t('seller_offers.flag4'),
      },
      {
        value: FlagValues.FLAG5,
        label: t('seller_offers.flag5'),
      },
      {
        value: FlagValues.FLAG6,
        label: t('seller_offers.flag6'),
      },
    ],
    [i18next.language]
  )
  const handleSubmit = async () => {
    setErrorContent(false)
    if (checked.flag === FlagValues.FLAG6 && content.length < 5) {
      setErrorContent(true)
      return
    }
    const form = new FormData()
    form.append('type', checked.flag)
    form.append('title', checked.flag)
    form.append('content', content)
    try {
      await createReclamationReport(form).unwrap()
      Toast.show({
        text1: t('seller_offers.flag_msg'),
        type: 'success',
        visibilityTime: 4000,
      })
      bottomSheetRef?.current?.close()
    } catch (error) {
      logError(error)
      Toast.show({
        text1: t('common.error'),
        type: 'error',
        visibilityTime: 4000,
      })
      bottomSheetRef?.current?.close()
    }
  }
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      closeModal={() => {
        onCloseStore?.()
      }}
    >
      <KeyboardAwareScrollView style={{ flex: 1 }} automaticallyAdjustKeyboardInsets>
        <View style={{ gap: 10 }}>
          <Body.B16
            text={reportStore ? t('seller_offers.flag_store') : t('seller_offers.flag')}
            fontWeight={'Bold'}
            textAlign="center"
          />
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
          <Body.B16
            style={{
              marginLeft: i18next.language !== 'ar' ? '7%' : 0,
              marginRight: i18next.language !== 'ar' ? 0 : '7%',
            }}
            text={
              reportStore
                ? t('seller_offers.flag_subtitle_store')
                : t('seller_offers.flag_subtitle')
            }
          />
        </View>
        <View style={[styles.radioGroup, styles.sortContent]}>
          {ListRadios.map((radio, index) => (
            <Pressable
              onPress={() => setChecked((prev) => ({ ...prev, flag: radio.value }))}
              style={{
                flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
                alignItems: 'center',
                marginBottom: 10,
              }}
              key={radio.value}
            >
              <RadioButton.Android
                onPress={() => setChecked((prev) => ({ ...prev, flag: radio.value }))}
                value={radio.value}
                color={colors.mainColor}
                status={checked.flag === radio.value ? 'checked' : 'unchecked'}
              />
              <Body.B16
                style={checked.flag === radio.value ? { fontWeight: '700' } : {}}
                text={radio.label}
              />
            </Pressable>
          ))}
          {checked.flag === FlagValues.FLAG6 && (
            <AppTextInput
              value={content}
              onChangeText={(value) => {
                setContent(value)
                value.length > 5 && setErrorContent(false)
              }}
              multiline
              textAlignVertical="top"
              numberOfLines={5}
              error={errorContent ? t('min', { min: 5 }) : undefined}
              onSubmitEditing={() => {}}
              inputProps={{
                onBlur: () => {
                  content.length < 5 ? setErrorContent(true) : setErrorContent(false)
                },
              }}
            />
          )}
        </View>
        <View style={styles.sortContent}>
          <PrimaryButton
            loading={isLoading}
            onPress={handleSubmit}
            text={t('seller_offers.flag_btn')}
          />
        </View>
      </KeyboardAwareScrollView>
    </CustomBottomSheet>
  )
}
