import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, reclamationReportApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, reclamationReportApiSlice, extraOptions)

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

export const reclamationReportApiSlice = createApi({
  reducerPath: 'reclamationreportapi',
  tagTypes: ['reclamation'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createReclamationReport: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/report',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['reclamation'],
    }),
  }),
})

export const { useCreateReclamationReportMutation } = reclamationReportApiSlice
