import colors from '@config/colors'
import { t } from 'i18next'
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

const AlertDeleteComment = ({
  visible,
  onCancel,
  onDelete,
  deleteLoading,
}: {
  visible: boolean
  onCancel: () => void
  onDelete: any
  deleteLoading: boolean
}) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.alertContainer}>
          <Text style={styles.title}>{t('alerts.delete_reply_title')}</Text>
          <Text style={styles.message}>{t('alerts.delete_reply_desc')}</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
              <Text style={styles.cancelButtonText}>{t('common.Cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
              {deleteLoading ? (
                <ActivityIndicator color={colors.notificationColor} />
              ) : (
                <Text style={styles.deleteButtonText}>{t('cart.remove')}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
export default AlertDeleteComment
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    width: '80%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  title: {
    color: colors.goodBlack,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  message: {
    color: colors.fontColor,
    fontSize: 16,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelButton: {
    marginRight: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  cancelButtonText: {
    color: colors.goodBlack,
  },
  deleteButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    width: 100,
    borderColor: colors.notificationColor,
    borderWidth: 1,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: colors.notificationColor,
  },
})
