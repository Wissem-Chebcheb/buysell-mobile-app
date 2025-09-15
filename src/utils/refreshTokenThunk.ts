import { createAsyncThunk } from '@reduxjs/toolkit'
import { login } from '@services/redux/features/auth/authSlice'
import { RootState } from '@services/redux/store'
import axios from 'axios'
import Config from 'react-native-config'

export const refreshTokenThunk = createAsyncThunk(
  'auth/refreshToken',
  async (_, { getState, dispatch, rejectWithValue }) => {
    try {
      const state: RootState = getState()
      const refreshToken = state.auth.tokens?.refreshToken?.token
      const response = await axios.post(
        `${Config.BASE_URL}/api/v1/auth/refresh-tokens`,
        {},
        {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
            'Content-Type': 'application/json',
          },
        }
      )
      dispatch(login({ tokens: response?.data?.tokens }))
      return { tokens: response?.data?.tokens }
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)
