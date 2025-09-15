import AppButton from '@components/basic/buttons/app_button'
import React, { useState } from 'react'
import DatePicker from 'react-native-date-picker'
import AntDesign from 'react-native-vector-icons/AntDesign'

import styles from './style'
import colors from '@config/colors'
import i18next, { t } from 'i18next'
import moment from 'moment'
import 'moment/dist/locale/de'
import 'moment/locale/fr'
const AppDatePicker = ({
  value,
  handleChange,
}: {
  value: Date | null
  handleChange: (date: Date) => void
}) => {
  const [open, setOpen] = useState(false)
  moment.locale('fr')

  return (
    <>
      <AppButton
        text={value ? moment(value).format('DD/MM/YYYY') : t('common.last_purchase')}
        onPress={() => {
          setOpen(true)
        }}
        textStyle={styles.buttonText}
        style={styles.button}
        icon={<AntDesign name="calendar" size={22} color={colors.inputPlaceHolder} />}
      />
      <DatePicker
        modal
        open={open}
        locale={i18next.language}
        mode="date"
        title={t('common.select_date')}
        minimumDate={new Date(2024, 1, 1)}
        // maximumDate={new Date(2010, 11, 31)}
        date={value ?? new Date()}
        onConfirm={(date) => {
          setOpen(false)
          handleChange(date)
        }}
        // title={"Choisir une date"}
        cancelText={t('delivery.cancel')}
        confirmText={t('common.Confirmer')}
        onDateChange={(date) => {
          setOpen(false)
          handleChange(date)
        }}
        onCancel={() => {
          setOpen(false)
        }}
      />
    </>
  )
}

export default AppDatePicker
