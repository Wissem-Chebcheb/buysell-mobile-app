import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'

import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, commentApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, commentApiSlice, extraOptions)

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

export const commentApiSlice = createApi({
  reducerPath: 'commentapi',
  tagTypes: ['comment'],
  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    updateComment: builder.mutation({
      query: (data: any) => ({
        url: 'v1/report',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['comment'],
    }),
  }),
})

export const { useUpdateCommentMutation } = commentApiSlice
