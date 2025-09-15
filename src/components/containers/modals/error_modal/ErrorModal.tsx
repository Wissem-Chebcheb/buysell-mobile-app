import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import colors from '@config/colors'
import { t } from 'i18next'
import styles from './style/index'

interface ErrorModalProps {
  error: string
  close: () => void
}

export default function ErrorModal({ error, close }: Readonly<ErrorModalProps>) {
  return (
    <View style={styles.container}>
      <View style={styles.modalContent}>
        <Ionicons
          name="alert-circle-outline"
          size={48}
          color={colors.hot_red}
          style={styles.icon}
        />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.button} onPress={close}>
          <Text style={styles.buttonText}>{t('Ok')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
