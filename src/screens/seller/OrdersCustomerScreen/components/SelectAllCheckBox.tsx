import AppText from '@components/basic/app_text'
import colors from '@config/colors'
import React from 'react'
import { View } from 'react-native'
import { Checkbox } from 'react-native-paper'
import styles from '../style'
import { t } from 'i18next'
const SelectAllCheckBox = ({
  checked,
  onSelectAll,
}: {
  checked: boolean
  onSelectAll: any
}) => {
  return (
    <View style={styles.selectAll}>
      <AppText fontSize={12} text={t('seller_orders.select_all')} />
      <Checkbox.Android
        status={checked ? 'checked' : 'unchecked'}
        color={colors.mainColor}
        onPress={onSelectAll}
      />
    </View>
  )
}

export default SelectAllCheckBox
