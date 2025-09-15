import Config from 'react-native-config'

import { RootState } from '@services/redux/store'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

// Define base query with authorization header
const baseQuery = fetchBaseQuery({
  baseUrl: `${Config.BASE_URL}/api`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState)?.auth?.tokens?.accessToken?.token
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    return headers
  },
})
export const baseQueryStream = fetchBaseQuery({
  baseUrl: `${Config.STREAMING_URL}/api`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState)?.auth?.tokens?.accessToken?.token
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    return headers
  },
})

export default baseQuery
