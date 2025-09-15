import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@services/redux/store'

const initialState = {
  id: null as string | null,
}

export const sellerSlice = createSlice({
  name: 'seller',
  initialState,
  reducers: {
    setOwnerSellerId: (
      state,
      action: PayloadAction<{
        id: string | null
      }>
    ) => {
      state.id = action.payload.id
    },
    removeCreateSeller: (state) => {
      state.id = null
    },
  },
})
export const { setOwnerSellerId } = sellerSlice.actions
export const selectSeller = (state: RootState) => state.seller

export default sellerSlice.reducer
