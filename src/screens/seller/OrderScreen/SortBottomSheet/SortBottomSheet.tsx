/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import styles from './style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { RadioButton } from 'react-native-paper'
import { t } from 'i18next'
import { OrderOption, SnapPoints } from '@Types/global.types'
import CustomBottomSheet from '@components/CustomBottomSheet'
interface SortBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  options: OrderOption[]
  onSort: (text: string) => void
  checked: string
  handleSort: (newValue: string) => void
}
const SortBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  onSort,
  options,
  checked,
}: SortBottomSheetProps) => {
  const [checkedValue, setCheckedValue] = useState(checked)
  const handleSort = (value: string) => {
    setCheckedValue(value)
  }
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View style={styles.bottomSheetMain}>
        <View>
          <View style={styles.gap20}>
            <Body.B16 text={t('seller_offers.sort')} fontWeight={'Bold'} textAlign="center" />
          </View>
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
        </View>
        <View style={{ paddingHorizontal: 16 }}>
          {options.map((item, index) => (
            <Pressable
              onPress={() => handleSort(item.value)}
              key={index}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <RadioButton.Android
                color={colors.primary}
                value={item.value}
                status={item.value === checkedValue ? 'checked' : 'unchecked'}
                onPress={() => handleSort(item.value)}
              />
              <Body.B16
                text={`${item.label}`}
                fontWeight={checkedValue == item.value ? 'Bold' : 'Regular'}
              />
            </Pressable>
          ))}
        </View>
        <View style={styles.bottomSheetContent}>
          <PrimaryButton text={t('common.Confirmer')} onPress={() => onSort(checkedValue)} />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default SortBottomSheet
