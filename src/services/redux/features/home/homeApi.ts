import { createApi } from '@reduxjs/toolkit/query/react'
import { HomePageResponse } from '@Types/global.types'
import { axiosBaseQuery } from '@utils/api'

export const homeApiSlice = createApi({
  reducerPath: 'homeapi',
  tagTypes: ['sections'],

  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getHomePage: builder.query<HomePageResponse, void>({
      query: () => ({ url: '/v1/pages/public?type=homepage&mobileapp=true', method: 'GET' }),
      extraOptions: {
        maxRetries: 3,
      },
      keepUnusedDataFor: 0,

      providesTags: ['sections'],
    }),
  }),
})

export const { useGetHomePageQuery } = homeApiSlice
