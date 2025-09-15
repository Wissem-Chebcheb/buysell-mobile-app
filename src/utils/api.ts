// axiosBaseQuery.ts
import { BaseQueryFn } from '@reduxjs/toolkit/query'
import axiosInstance from './axiosInstance'
import { AxiosRequestConfig, AxiosError } from 'axios'

export const axiosBaseQuery =
  (): BaseQueryFn<{
    url: string
    method: AxiosRequestConfig['method']
    body?: AxiosRequestConfig['data']
    params?: AxiosRequestConfig['params']
    headers?: AxiosRequestConfig['headers']
  }> =>
  async (config) => {
    const { url, method, body: data, params, headers } = config
    try {
      const result = await axiosInstance({ url, method, params, data, headers })
      return { data: result.data }
    } catch (axiosError) {
      const err = axiosError as AxiosError
      return {
        error: {
          status: err.response?.status || 500,
          data: err.response?.data || err.message,
        },
      }
    }
  }
