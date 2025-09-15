import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, documentApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, documentApiSlice, extraOptions)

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

export const documentApiSlice = createApi({
  reducerPath: 'documentapi',
  tagTypes: ['seller-docs'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getSellerDocuments: builder.query({
      query: () => ({
        url: 'v1/document/seller-docs',
        method: 'GET',
      }),
    }),
    documentUpload: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/document/upload',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['seller-docs'],
    }),
    deleteDocument: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/document/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['seller-docs'],
    }),
  }),
})

export const {
  useDocumentUploadMutation,
  useDeleteDocumentMutation,
  useGetSellerDocumentsQuery,
} = documentApiSlice
