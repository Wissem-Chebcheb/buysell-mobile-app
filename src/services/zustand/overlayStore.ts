import { ReactNode } from 'react'
import { ViewStyle } from 'react-native'
import { ModalProps } from 'react-native-paper'
import { create } from 'zustand'

//const screenHeight = Dimensions.get('window').height;
interface ModalOptions {
  modalProps?: Omit<ModalProps, 'visible'>
  modalStyle?: ViewStyle
}
interface OverlayState {
  visible: boolean
  options: ModalOptions
  close: () => void
  modal: (children: ReactNode, header?: ReactNode, options?: ModalOptions) => { open: () => void; close: () => void }
  children?: React.ReactNode
  header?: React.ReactNode
}
const defaultModalStyle: ViewStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  position: 'absolute',
  bottom: 0,
  width: '100%',
  overflow: 'hidden',
  padding: 20,
  // maxHeight: screenHeight * 0.9,
}
const defaultModalProps: Omit<ModalProps, 'visible'> = {
  children: null,
}

export const useOverlayStore = create<OverlayState>((set) => ({
  options: {
    modalProps: defaultModalProps,
    modalStyle: defaultModalStyle,
  },
  visible: false,
  close: () =>
    set(() => ({
      visible: false,
      options: {
        modalProps: defaultModalProps,
        modalStyle: defaultModalStyle,
      },
    })),
  modal: (children, header, options) => {
    set((state) => ({
      children,
      header,
      options: { ...state.options, ...options },
    }))
    return {
      open: () => set(() => ({ visible: true })),
      close: () => set(() => ({ visible: false })),
    }
  },
}))
