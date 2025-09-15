import { createApi } from '@reduxjs/toolkit/query/react'
import { UpdateArtisanType } from '@Types/supplier.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, artisanApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, artisanApiSlice, extraOptions)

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

export const artisanApiSlice = createApi({
  reducerPath: 'artisanapi',
  tagTypes: ['profile'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createArtisan: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/artisan/create',
        method: 'POST',
        body: formData,
      }),
    }),

    getArtisanProfile: builder.query({
      query: () => ({ url: 'v1/artisan/profile', method: 'GET' }),
      extraOptions: {
        maxRetries: 10,
      },
      providesTags: ['profile'],
    }),

    getArtisanById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/artisan/profile/${id}`,
        method: 'GET',
      }),

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getArtisanReviews: builder.query({
      query: ({ id, page }: { id: string; page: number }) => ({
        url: `v1/artisan/reviews/${id}?page=${page}`,
        method: 'GET',
      }),

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    updateArtisanProfile: builder.mutation({
      query: ({ id, enterpriseData }: { id: string; enterpriseData: UpdateArtisanType }) => ({
        url: `v1/artisan/update/${id}`,
        method: 'PUT',
        body: enterpriseData,
      }),
      invalidatesTags: ['profile'],
    }),
    getTopArtisants: builder.query({
      query: ({ limit, category }: { limit: number; category: string }) => ({
        url: `v1/artisan/top/${limit}?category[]=${category}`,
        method: 'GET',
      }),

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
  }),
})

export const {
  useCreateArtisanMutation,
  useGetArtisanProfileQuery,
  useUpdateArtisanProfileMutation,
  useGetTopArtisantsQuery,
  useGetArtisanByIdQuery,
  useGetArtisanReviewsQuery,
} = artisanApiSlice
