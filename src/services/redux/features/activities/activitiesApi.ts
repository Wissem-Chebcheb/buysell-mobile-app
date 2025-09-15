import { createApi } from '@reduxjs/toolkit/query/react'
import { ActivityRes, CategoryRes } from '@Types/wilaya.types'
import { axiosBaseQuery } from '@utils/api'

import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, activitiesApiSlice, extraOptions) => {
//     const state = activitiesApiSlice.getState()
//     const tokens = (state as RootState).auth.tokens
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, activitiesApiSlice, extraOptions)

//     // bail out of re-tries immediately if unauthorized,
//     // because we know successive re-retries would be redundant
//     if (result.error?.status === 401) {
//       retry.fail(result.error)
//     }

//     return result
//   },
//   {
//     maxRetries: 3,
//   }
// )

export const activitiesApiSlice = createApi({
  reducerPath: 'activitiesapi',
  tagTypes: ['activities', 'categories', 'subcategories'],

  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getAllActivities: builder.query<ActivityRes[], void>({
      query: () => ({ url: 'v1/activity', method: 'GET' }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['activities'],
    }),
    getActivitiesByType: builder.query({
      query: ({ type }: { type: string }) => ({
        url: `v1/activity/type/${type}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['activities'],
    }),
    getAllCategories: builder.query({
      query: ({ notEmpty }: { notEmpty?: boolean }) => {
        return { url: notEmpty ? 'v1/category?notEmpty=true' : 'v1/category', method: 'GET' }
      },
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['categories'],
    }),
    getParticularCategories: builder.query({
      query: () => ({ url: 'v1/category/activity/particular', method: 'GET' }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['categories'],
    }),
    getCategoriesByActivity: builder.query<
      CategoryRes[],
      { code: string; notEmpty?: boolean }
    >({
      query: ({ code, notEmpty }: { code: string; notEmpty?: boolean }) => ({
        url: notEmpty
          ? `v1/category/activity/${code}?notEmpty=true`
          : `v1/category/activity/${code}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['categories'],
    }),
    getAllSubCategoriesOfCategory: builder.query({
      query: ({ code, notEmpty }: { code: string; notEmpty?: boolean }) => ({
        url: `v1/sub-category/category/${code}?notEmpty=${notEmpty ? true : false}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['subcategories'],
    }),
  }),
})

export const {
  useGetAllActivitiesQuery,
  useGetActivitiesByTypeQuery,
  useGetAllCategoriesQuery,
  useGetParticularCategoriesQuery,
  useGetCategoriesByActivityQuery,
  useGetAllSubCategoriesOfCategoryQuery,
} = activitiesApiSlice
