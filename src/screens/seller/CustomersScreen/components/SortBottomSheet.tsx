import HeaderFilter from '@components/HeaderFilter'
import BottomSheet from '@gorhom/bottom-sheet'
import renderBackdrop from '@utils/bottomSheet'
import React from 'react'
import { RadioButton } from 'react-native-paper'
import { SharedValue } from 'react-native-reanimated'
import styles from '../style'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import { Pressable, View } from 'react-native'
import PrimaryButton from '@components/basic/buttons/primary_button'
import i18next, { t } from 'i18next'
import { ListRadios } from '../data'
import { SortCustomer } from '@Types/global.types'
import CustomBottomSheet from '@components/CustomBottomSheet'

interface SortProps {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: (number | string)[] | SharedValue<(string | number)[]> | undefined
  setChecked: (value: SortCustomer) => void
  checked: SortCustomer | null
  handleConfirmeSort: () => void
}
export const SortBottomSheet: React.FC<SortProps> = ({
  bottomSheetRef,
  snapPoints,
  setChecked,
  checked,
  handleConfirmeSort,
}) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <HeaderFilter trier />
      <View style={[styles.radioGroup, styles.sortContent]}>
        {ListRadios().map((radio, index) => (
          <Pressable
            onPress={() => setChecked(radio)}
            style={[
              styles.radioItem,
              { flexDirection: i18next.language === 'ar' ? 'row-reverse' : 'row' },
            ]}
            key={index}
          >
            <RadioButton.Android
              value={radio.value}
              color={colors.mainColor}
              status={checked?.value === radio.value ? 'checked' : 'unchecked'}
            />
            <Body.B16
              style={checked?.value === radio.value ? { fontWeight: '700' } : {}}
              text={radio.label}
            />
          </Pressable>
        ))}
      </View>
      <View style={styles.sortContent}>
        <PrimaryButton onPress={handleConfirmeSort} text={t('common.Confirmer')} />
      </View>
    </CustomBottomSheet>
  )
}
