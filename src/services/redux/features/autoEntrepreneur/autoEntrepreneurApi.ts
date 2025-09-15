import { createApi } from '@reduxjs/toolkit/query/react'
import { UpdateArtisanType } from '@Types/supplier.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, autoEntrepreneurApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, autoEntrepreneurApiSlice, extraOptions)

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

export const autoEntrepreneurApiSlice = createApi({
  reducerPath: 'autoEntrepreneurapi',
  tagTypes: ['profile'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createAutoEntrepreneur: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/auto-entrepreneur/create',
        method: 'POST',
        body: formData,
      }),
    }),

    updateAutoEntrepreneurProfile: builder.mutation({
      query: ({ id, enterpriseData }: { id: string; enterpriseData: UpdateArtisanType }) => ({
        url: `v1/auto-entrepreneur/update/${id}`,
        method: 'PUT',
        body: enterpriseData,
      }),
      invalidatesTags: ['profile'],
    }),
  }),
})

export const { useCreateAutoEntrepreneurMutation, useUpdateAutoEntrepreneurProfileMutation } =
  autoEntrepreneurApiSlice
