import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query'
import baseQuery from './baseQuery'
import { logError } from './firebase'
import { RootState } from '@services/redux/store'
import { login, logout } from '@services/redux/features/auth/authSlice'
import Config from 'react-native-config'

export const baseQueryRefresh = fetchBaseQuery({
  baseUrl: `${Config.BASE_URL}/api`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState)?.auth?.tokens?.refreshToken?.token
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    return headers
  },
})

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, store, extraOptions) => {
  let result = await baseQuery(args, store, extraOptions)
  const authState = (store.getState() as RootState).auth
  if (result?.error?.status === 401 && result?.error?.data?.code === 'TOKEN_EXPIRED') {
    if (!authState?.tokens?.accessToken || !authState?.tokens?.refreshToken) return result
    store.dispatch(login({ tokens: authState?.tokens }))
    try {
      const refreshResult = await baseQueryRefresh(
        {
          url: 'v1/auth/refresh-tokens',
          method: 'POST',
        },
        store,
        extraOptions
      )
      if (refreshResult?.data) {
        store.dispatch(login({ tokens: refreshResult?.data?.tokens }))
        result = await baseQuery(args, store, extraOptions)
      } else {
        if (extraOptions && extraOptions?.headers) {
          delete extraOptions?.headers['authorization']
        }
        store.dispatch(logout())
      }
    } catch (err) {
      if (extraOptions && extraOptions?.headers) {
        delete extraOptions?.headers['authorization']
      }
      logError(err)
      store.dispatch(logout())
    }
  }
  return result
}

export default baseQueryWithReauth
