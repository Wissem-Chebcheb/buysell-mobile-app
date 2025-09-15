import { createSlice } from '@reduxjs/toolkit'

export const redirectApiSlice = createSlice({
  name: 'redirect',
  initialState: {
    targetPage: null,
    params: null,
    chooseProfile: false,
  },
  reducers: {
    setRedirectPage(state, action) {
      const { page, params } = action.payload
      state.targetPage = page
      state.params = params || null
    },
    clearRedirectPage(state) {
      state.targetPage = null
      state.params = null
    },
    setChooseProfile(state, action) {
      state.chooseProfile = action.payload
    },
  },
})

export const { setRedirectPage, clearRedirectPage, setChooseProfile } =
  redirectApiSlice.actions

export default redirectApiSlice.reducer
