import { TokensType } from '@Types/auth.types'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@services/redux/store'

const initialState = {
  onBoarded: false,
  loggedin: false,
  tokens: null as TokensType | null,
  firebasetoken: null as string | null,
  fmcToken: null as string | null,
  connected: false,
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{
        tokens?: TokensType | null
        fmcToken?: string | null
        onBoarded?: boolean
        loggedin?: boolean
      }>
    ) => {
      if (action.payload.tokens !== undefined) {
        state.tokens = action.payload.tokens
      }
      if (action.payload.fmcToken !== undefined) {
        state.fmcToken = action.payload.fmcToken
      }
      if (action.payload.onBoarded !== undefined) {
        state.onBoarded = action.payload.onBoarded
      }
      if (action.payload.loggedin !== undefined) {
        state.loggedin = action.payload.loggedin
      }
    },
    setOnBoarded: (state, action: PayloadAction<{ onBoarded: boolean | undefined }>) => {
      state.onBoarded = action.payload.onBoarded ?? false
    },
    setLoginStatus: (state, action: PayloadAction<{ loggedin: boolean | undefined }>) => {
      state.loggedin = action.payload.loggedin ?? false
    },
    setFirebaseToken: (state, action: PayloadAction<{ firebasetoken: string | null }>) => {
      state.firebasetoken = action.payload.firebasetoken
    },
    setFmcToken: (state, action: PayloadAction<{ fmcToken: string | null }>) => {
      state.fmcToken = action.payload.fmcToken
    },
    logout: (state) => {
      state.tokens = null
      state.loggedin = false
      state.onBoarded = false
    },
    setConnection: (state, action: PayloadAction<{ connected: boolean | null }>) => {
      state.connected = action.payload.connected ?? false
    },
  },
})

export const {
  login,
  setOnBoarded,
  setLoginStatus,
  setFirebaseToken,
  setFmcToken,
  logout,
  setConnection,
} = authSlice.actions

export const selectUser = (state: RootState) => state.auth

export default authSlice.reducer
