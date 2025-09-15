import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import type { FetchArgs } from '@reduxjs/toolkit/query'
import Config from 'react-native-config'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'
import { axiosBaseQuery } from '@utils/api'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, particularApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, particularApiSlice, extraOptions)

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

export const particularApiSlice = createApi({
  reducerPath: 'particularapi',
  tagTypes: ['profile'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createParticular: builder.mutation({
      query: ({ formData }: { formData: FormData }) => ({
        url: 'v1/particular/create',
        method: 'POST',
        body: formData,
      }),
    }),
    updateParticular: builder.mutation({
      query: ({ formData, id }: { formData: FormData; id: string }) => ({
        url: `v1/particular/update/${id}`,
        method: 'POST',
        body: formData,
      }),
    }),

    getParticularProfile: builder.query({
      query: () => ({
        url: 'v1/particular/profile-owner',
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 10,
      },
      providesTags: ['profile'],
    }),
  }),
})

export const {
  useCreateParticularMutation,
  useGetParticularProfileQuery,
  useUpdateParticularMutation,
} = particularApiSlice
