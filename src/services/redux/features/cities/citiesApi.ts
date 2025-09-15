import { createApi } from '@reduxjs/toolkit/query/react'
import { ActivityRes } from '@Types/wilaya.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, citiesApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, citiesApiSlice, extraOptions)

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

export const citiesApiSlice = createApi({
  reducerPath: 'citiesApiSlice',
  tagTypes: ['wilayas', 'communes'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getAllWilayas: builder.query({
      query: () => ({
        url: 'v1/wilaya',
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['wilayas'],
    }),
    getCommunesByWilaya: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/commune/wilaya/${id}`,
      }),
      providesTags: ['communes'],
    }),
    getActivitiesNotEmpty: builder.query<ActivityRes[], void>({
      query: () => ({
        url: 'v1/activity?notEmpty=true',
        method: 'GET',
      }),
    }),
  }),
})

export const {
  useGetAllWilayasQuery,
  useGetCommunesByWilayaQuery,
  useGetActivitiesNotEmptyQuery,
} = citiesApiSlice
