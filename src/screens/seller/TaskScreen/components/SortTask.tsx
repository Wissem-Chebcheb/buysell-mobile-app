import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import { RadioButton } from 'react-native-paper'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import styles from '../style'

interface Props {
  onClose: () => void
  onSort: (orderBy: 'DESC' | 'ASC') => void
  filter: {
    orderBy: 'DESC' | 'ASC'
    status?: string
  }
}
const SortTask = ({ onClose, onSort, filter }: Props) => {
  const [checked, setChecked] = useState<'DESC' | 'ASC'>(filter?.orderBy)
  const ListRadios = [
    {
      value: 'DESC',
      label: t('seller_offers.most_recent_publication_date'),
    },
    {
      value: 'ASC',
      label: t('seller_offers.oldest_publication_date'),
    },
  ] as { value: 'DESC' | 'ASC'; label: string }[]

  return (
    <View style={styles.sortContent}>
      <View style={styles.radioGroup}>
        {ListRadios.map((radio) => (
          <Pressable
            onPress={() => setChecked(radio.value)}
            style={styles.radioItem}
            key={radio.value}
          >
            <RadioButton.Android
              value={radio.value}
              onPress={() => setChecked(radio.value)}
              color={colors.mainColor}
              status={checked === radio.value ? 'checked' : 'unchecked'}
            />
            <Body.B16
              style={checked === radio.value ? { fontWeight: '700' } : {}}
              text={radio.label}
            />
          </Pressable>
        ))}
      </View>
      <View style={styles.buttonContainer}>
        <AppButton
          text={t('common.confirm')}
          style={styles.primaryButton}
          onPress={() => onSort(checked)}
        />
        <AppButton
          text={t('common.Cancel')}
          style={styles.outlineButton}
          textStyle={styles.outlineButtonText}
          onPress={onClose}
        />
      </View>
    </View>
  )
}

export default SortTask
