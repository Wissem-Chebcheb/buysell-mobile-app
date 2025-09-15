// axiosInstance.ts
import axios from 'axios'
import { RootState, store } from '@services/redux/store'
import { login, logout } from '@services/redux/features/auth/authSlice'
import Config from 'react-native-config'
import { refreshTokenThunk } from './refreshTokenThunk'
import { openOverlay } from '@services/redux/features/overlay/overlaySlice'
let isRefreshing = false
let failedQueue: any[] = []

const logOutUser = async () => {
  try {
    await axiosInstance.post(
      '/v1/auth/logout',
      {},
      {
        headers: {
          fmcToken: store.getState().auth.fmcToken,
        },
      }
    )
  } catch (logoutError) {
    console.warn('Logout backend failed:', logoutError)
  }
}
const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error)
    else prom.resolve(token)
  })
  failedQueue = []
}

const axiosInstance = axios.create({
  baseURL: `${Config.BASE_URL}/api`,
})

axiosInstance.interceptors.request.use((config) => {
  const token = (store.getState() as RootState).auth.tokens?.accessToken?.token
  if (config.url?.includes('auth/refresh-tokens')) return config
  if (config.data instanceof FormData) {
    config.headers['Content-Type'] = 'multipart/form-data'
  } else {
    config.headers['Content-Type'] = 'application/json'
  }
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
    // if (!config.headers['bs-lang']) {
    //   const locale = i18next.language
    //   config.headers['bs-lang'] = locale ?? 'fr'
    // }
  }
  return config
})
let accountDisabledShown = false
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response?.data?.code === 'auth/user_disabled') {
      if (!accountDisabledShown) {
        accountDisabledShown = true
        store.dispatch(openOverlay({}))
        store.dispatch(logout())
        await logOutUser()
      }
      return
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers['Authorization'] = 'Bearer ' + token
          return axiosInstance(originalRequest)
        })
      }
      originalRequest._retry = true
      isRefreshing = true
      try {
        const response = await store.dispatch(refreshTokenThunk()).unwrap()
        const newToken = response?.tokens?.accessToken?.token
        store.dispatch(login({ tokens: response?.tokens }))
        axiosInstance.defaults.headers.common['Authorization'] = 'Bearer ' + newToken
        processQueue(null, newToken)
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`
        return axiosInstance(originalRequest)
      } catch (err) {
        failedQueue = []
        processQueue(err, null)
        await logOutUser()
        store.dispatch(logout())
        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
