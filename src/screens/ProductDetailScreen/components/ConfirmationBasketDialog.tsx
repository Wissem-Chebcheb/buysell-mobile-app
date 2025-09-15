import React, { FC } from 'react'
import { Modal, TouchableOpacity, View } from 'react-native'
import AddToCart from './custom-icons'
import { StyleSheet } from 'react-native'
import { Text } from 'react-native'
import Body from '@components/Text/Body'
import { t } from 'i18next'

interface Props {
  onClose: () => void
  onViewCart: () => void
  visible: boolean
}
const ConfirmationBasketDialog: FC<Props> = ({ onClose, visible, onViewCart }) => {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Icône panier */}
          <AddToCart />

          {/* Texte principal */}
          <Body.B16 style={styles.title} text={t('product.successfully_added_to_cart')} />
          <Text style={styles.subtitle}>{t('product.item_added_successfully')}</Text>

          {/* Boutons */}
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.primaryBtn} onPress={onViewCart}>
              <Text style={styles.primaryText}>{t('product.view_cart')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={onClose}>
              <Text style={styles.secondaryText}>{t('product.continue_shopping')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 6,
    textAlign: 'center',
  },
  buttons: {
    flexDirection: 'column',
    marginTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    gap: 10,
  },
  primaryBtn: {
    backgroundColor: '#008080',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  primaryText: {
    color: 'white',
    fontWeight: 'bold',
  },
  secondaryBtn: {
    borderColor: '#008080',
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  secondaryText: {
    color: '#008080',
    fontWeight: 'bold',
  },
})
export default ConfirmationBasketDialog
