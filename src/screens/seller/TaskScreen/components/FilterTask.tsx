import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import { Checkbox } from 'react-native-paper'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import styles from '../style'

interface Props {
  onClose: () => void
  onFilter: (status: string[]) => void
  filter: {
    orderBy: 'DESC' | 'ASC'
    status?: string
  }
}
const FilterTask = ({ onClose, onFilter, filter }: Props) => {
  const [checked, setChecked] = useState<string[]>(
    filter?.status ? filter.status.split(',') : []
  )
  const ListRadios = [
    {
      value: 'pending',
      label: t('task.accept'),
    },
    {
      value: 'accepted',
      label: t('task.send'),
    },
    {
      value: 'send',
      label: t('task.deliver'),
    },
  ] as { value: string; label: string }[]

  return (
    <View style={styles.sortContent}>
      <View style={styles.radioGroup}>
        {ListRadios.map((radio) => (
          <Pressable
            onPress={() => {
              if (checked.includes(radio.value)) {
                setChecked(checked.filter((item) => item !== radio.value))
              } else setChecked((prev) => [...prev, radio.value])
            }}
            style={styles.radioItem}
            key={radio.value}
          >
            <Checkbox.Android
              color={colors.mainColor}
              status={checked.includes(radio.value) ? 'checked' : 'unchecked'}
            />
            <Body.B16
              style={checked.includes(radio.value) ? { fontWeight: '700' } : {}}
              text={radio.label}
            />
          </Pressable>
        ))}
      </View>
      <View style={styles.buttonContainer}>
        <AppButton
          text={t('common.confirm')}
          style={styles.primaryButton}
          onPress={() => onFilter(checked)}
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

export default FilterTask
