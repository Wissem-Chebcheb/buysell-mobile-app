import { ModalProps, ViewStyle } from 'react-native'
import { Modal } from 'react-native-paper'

interface ModalOptions {
  modalProps?: Omit<ModalProps, 'visible'>
  modalStyle?: ViewStyle
}

interface OverlayProps {
  modalProps?: ModalProps
  visible?: boolean
  options?: ModalOptions
  close: () => void
  children?: React.ReactNode
}

export default function ModalOverlay({
  modalProps,
  options,
  close,
  visible = false,
  children,
}: Readonly<OverlayProps>) {
  return (
    <Modal
      visible={visible}
      dismissableBackButton={true}
      style={{
        opacity: 0.9,
        backgroundColor: 'rgba(0,0,0,0.5)',
      }}
      onDismiss={close}
      dismissable={true}
      contentContainerStyle={options?.modalStyle}
      {...modalProps}
    >
      {children}
    </Modal>
  )
}
