import BottomSheet from '@gorhom/bottom-sheet'
import { createSlice } from '@reduxjs/toolkit'

export const logoutBottomSlice = createSlice({
  name: 'logoutBottom',
  initialState: {
    showLogoutSheet: false,
  },
  reducers: {
    setShowLogoutSheet: (state, action) => {
      state.showLogoutSheet = action.payload
    },
  },
})

export const { setShowLogoutSheet } = logoutBottomSlice.actions
export const toggleLogoutSheet =
  (bottomSheetRef: React.RefObject<BottomSheet> | null) => () => {
    bottomSheetRef?.current?.snapToIndex(0)
  }

export default logoutBottomSlice.reducer
