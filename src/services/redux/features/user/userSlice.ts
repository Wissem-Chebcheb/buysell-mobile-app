import { FirebaseMessagingTypes } from '@react-native-firebase/messaging'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@services/redux/store'
import { UserRes } from '@Types/auth.types'

const initialState = {
  data: null as UserRes['user'] | null,
  isSeller: true as boolean | null,
  notifications: [] as FirebaseMessagingTypes.RemoteMessage[],
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsSeller: (
      state,
      action: PayloadAction<{
        isSeller: boolean
      }>
    ) => {
      state.isSeller = action.payload.isSeller
    },
    setUser: (
      state,
      action: PayloadAction<{
        user: UserRes['user'] | null
      }>
    ) => {
      state.data = action.payload.user
    },
    removeUser: (state) => {
      state.data = null
    },
    userLogout: (state) => {
      state.data = null
      state.isSeller = null
      state.notifications = []
    },
    addNotification: (state, action: PayloadAction<FirebaseMessagingTypes.RemoteMessage>) => {
      state.notifications.push(action.payload)
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
  },
})

export const {
  setUser,
  setIsSeller,
  removeUser,
  userLogout,
  addNotification,
  clearNotifications,
} = userSlice.actions

export const selectUser = (state: RootState) => state.user

export default userSlice.reducer
