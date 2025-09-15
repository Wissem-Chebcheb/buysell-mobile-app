import createDefaultStylesModal from '@components/Modal/style'
import colors from '@config/colors'
import { t } from 'i18next'
import { AlertTriangle } from 'lucide-react-native'
import React from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native'
import { Button, Modal, Portal, Text } from 'react-native-paper'

const StoreDisabledModal = ({
  visible,
  onClose,
}: {
  visible: boolean
  onClose: () => void
}) => {
  const styles = createDefaultStylesModal()
  return (
    <Portal>
      <Modal visible={visible} contentContainerStyle={styles.modal} onDismiss={onClose}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.iconContainer}>
            <AlertTriangle color={colors.cold_red} size={40} />
          </View>
          <Text variant="titleLarge" style={styles.title}>
            {t('common.store_disabled')}
          </Text>
          <Text style={styles.description}>{t('common.store_disabled_message')}</Text>
          <View style={{ gap: 15 }}>
            <Button
              style={{ backgroundColor: colors.mainColor }}
              mode="contained"
              textColor="#fff"
              onPress={onClose}
            >
              {t('hint.understood')}
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  )
}

export default StoreDisabledModal
