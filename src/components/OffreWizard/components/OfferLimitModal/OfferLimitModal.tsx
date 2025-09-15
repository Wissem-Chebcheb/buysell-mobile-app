import PrimaryButton from '@components/basic/buttons/primary_button'
import colors from '@config/colors'
import { t } from 'i18next'
import { TriangleAlert } from 'lucide-react-native'
import React from 'react'
import { Modal, View, Text, StyleSheet } from 'react-native'
const OfferLimitModal = ({
  visible,
  handleClose,
}: {
  visible: boolean
  handleClose: () => void
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <TriangleAlert size={56} color={colors.warning} />
          <Text style={styles.title}>{t('seller_offers.limit_reached')}</Text>
          <Text style={styles.message}>{t('seller_offers.max_limit')}</Text>
          <PrimaryButton
            style={{ backgroundColor: 'white', borderColor: colors.mainColor, borderWidth: 1 }}
            text={t('hint.understood')}
            textStyle={{ color: colors.mainColor }}
            onPress={handleClose}
          />
        </View>
      </View>
    </Modal>
  )
}

export default OfferLimitModal
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 20,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 15,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    color: colors.goodBlack,
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
    color: colors.goodBlack,
  },
})
