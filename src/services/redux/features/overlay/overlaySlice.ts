/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { ReactNode } from 'react'
import { ViewStyle } from 'react-native'
import { ModalProps } from 'react-native-paper'

interface ModalOptions {
  modalProps?: Omit<ModalProps, 'visible'>
  modalStyle?: ViewStyle
}

interface OverlayState {
  visible: boolean
  options: ModalOptions
  children?: ReactNode
  header?: ReactNode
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
}

const defaultModalProps: Omit<ModalProps, 'visible'> = {
  children: null,
}

const initialState: OverlayState = {
  visible: false,
  options: {
    modalProps: defaultModalProps,
    modalStyle: defaultModalStyle,
  },
}

const overlaySlice = createSlice({
  name: 'overlay',
  initialState,
  reducers: {
    openOverlay: (
      state,
      action: PayloadAction<{
        // children: ReactNode
        header?: ReactNode
        options?: ModalOptions
      }>
    ) => {
      state.visible = true
      // state.children = action.payload.children
      state.header = action.payload.header
      state.options = { ...state.options, ...action.payload.options } as any
    },
    closeOverlay: (state) => {
      state.visible = false
      state.children = undefined
      state.header = undefined
      state.options = {
        modalProps: defaultModalProps as any,
        modalStyle: defaultModalStyle,
      }
    },
  },
})

export const { openOverlay, closeOverlay } = overlaySlice.actions
export default overlaySlice.reducer
