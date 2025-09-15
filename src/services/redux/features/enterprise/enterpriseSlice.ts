import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@services/redux/store'

const initialState = {
  id: null as string | null,
}

export const enterpriseSlice = createSlice({
  name: 'enterprise',
  initialState,
  reducers: {
    setOwnerEnterpriseId: (
      state,
      action: PayloadAction<{
        id: string | null
      }>
    ) => {
      state.id = action.payload.id
    },
    removeCreateEnterpise: (state) => {
      state.id = null
    },
  },
})

export const { setOwnerEnterpriseId } = enterpriseSlice.actions

export const selectEnterprise = (state: RootState) => state.enterprise

export default enterpriseSlice.reducer
