import { ModalProps } from 'react-native'
import { useOverlayStore } from '@stores/overlayStore'
import { Modal } from 'react-native-paper'

interface OverlayProps {
  modalProps?: ModalProps
}
export default function Overlay({ modalProps }: Readonly<OverlayProps>) {
  const { visible, close, children, options } = useOverlayStore()

  return (
    <Modal
      visible={visible}
      dismissableBackButton={true}
      style={{ opacity: 0.9, backgroundColor: 'rgba(0,0,0,0.5)' }}
      onDismiss={close}
      dismissable={true}
      contentContainerStyle={options?.modalStyle}
      {...modalProps}
    >
      {children}
    </Modal>
  )
}
