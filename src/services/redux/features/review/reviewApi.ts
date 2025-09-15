import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, reviewApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, reviewApiSlice, extraOptions)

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

export const reviewApiSlice = createApi({
  reducerPath: 'reviewapi',
  tagTypes: ['reviews'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createReview: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/review',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['reviews'],
    }),
    updateReview: builder.mutation({
      query: ({ id, description }: { id: string; description: string }) => ({
        url: `v1/review/${id}`,
        method: 'PUT',
        body: { description },
      }),
      invalidatesTags: ['reviews'],
    }),
    replyReview: builder.mutation({
      query: ({ id, reply }: { id: string; reply: string | null }) => ({
        url: `v1/review/${id}/reply`,
        method: 'PUT',
        body: { reply },
      }),
      invalidatesTags: ['reviews'],
    }),
    deleteReview: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/review/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['reviews'],
    }),
  }),
})

export const {
  useCreateReviewMutation,
  useReplyReviewMutation,
  useDeleteReviewMutation,
  useUpdateReviewMutation,
} = reviewApiSlice
