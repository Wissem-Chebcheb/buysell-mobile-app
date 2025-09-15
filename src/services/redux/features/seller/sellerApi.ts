import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, sellerApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, sellerApiSlice, extraOptions)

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

export const sellerApiSlice = createApi({
  reducerPath: 'sellerapi',
  tagTypes: ['profile'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createSeller: builder.mutation({
      query: (data: FormData) => ({
        url: 'v1/seller',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['profile'],
    }),
    updateSeller: builder.mutation({
      query: ({ id, data }: { id: string; data: FormData }) => ({
        url: `v1/seller/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['profile'],
    }),
    deleteSeller: builder.mutation({
      query: ({ id, type }: { id: string; type: string }) => ({
        url: `v1/seller/delete/${id}?type=${type}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['profile'],
    }),
    getSellerProfile: builder.query({
      query: ({ id }: { id?: string }) => ({
        url: `v1/seller/${id}/profile`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 10,
      },
      providesTags: ['profile'],
    }),
    getSellerStatus: builder.query({
      query: ({ id }: { id?: string }) => ({
        url: `v1/seller/${id}/current-status`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 10,
      },
      providesTags: ['profile'],
    }),

    getStoreById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/store/${id}`,
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getStoreStats: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/store/${id}/stats`,
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    getTopStores: builder.query({
      query: ({
        limit,
        category,
        activity,
        subCategory,
        type,
        amount,
      }: {
        limit: number
        amount?: string
        category?: string[]
        activity?: string[]
        subCategory?: string[]
        type?: string
      }) => {
        const params = new URLSearchParams()
        if (category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
        }

        if (type) {
          params.append('type', type)
        }
        if (amount) {
          params.append('amount', amount)
        }
        return {
          url: `v1/store/top/${limit}?${params.toString()}`,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
    getStoreReviews: builder.query({
      query: ({ id, page }: { id: string; page: number }) => ({
        url: `v1/store/${id}/reviews?page=${page}`,
        method: 'GET',
      }),

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
  }),
})

export const {
  useGetSellerProfileQuery,
  useCreateSellerMutation,
  useUpdateSellerMutation,
  useGetTopStoresQuery,
  useGetStoreByIdQuery,
  useGetStoreStatsQuery,
  useGetStoreReviewsQuery,
  useDeleteSellerMutation,
  useGetSellerStatusQuery,
} = sellerApiSlice
