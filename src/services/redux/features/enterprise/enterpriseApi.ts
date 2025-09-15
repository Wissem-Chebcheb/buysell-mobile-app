import { createApi } from '@reduxjs/toolkit/query/react'

import { UpdateEnterpriseType } from '@Types/supplier.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, enterpriseApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, enterpriseApiSlice, extraOptions)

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

export const enterpriseApiSlice = createApi({
  reducerPath: 'enterpriseapi',
  tagTypes: ['profile'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createEnterprise: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/enterprise/create',
        method: 'POST',
        body: formData,
      }),
    }),

    getEnterpriseProfile: builder.query({
      query: () => ({
        url: 'v1/enterprise/profile-owner',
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
    updateEnterpriseProfile: builder.mutation({
      query: ({
        id,
        enterpriseData,
        type,
      }: {
        id: string
        enterpriseData: UpdateEnterpriseType
        type?: string
      }) => {
        const params: Record<string, string> = type ? { type } : {}
        return {
          url: `v1/enterprise/update/${id}`,
          method: 'PUT',
          body: enterpriseData,
          params,
        }
      },
      invalidatesTags: ['profile'],
    }),

    inviteManager: builder.mutation({
      query: ({ phoneNumber, email }: { phoneNumber: string; email: string }) => ({
        url: 'v1/enterprise/manager/invite',
        method: 'POST',
        body: { phoneNumber, email },
      }),
      invalidatesTags: ['profile'],
    }),
  }),
})

export const {
  useCreateEnterpriseMutation,
  useGetEnterpriseProfileQuery,
  useUpdateEnterpriseProfileMutation,
  useInviteManagerMutation,
  useGetStoreByIdQuery,
  useGetStoreReviewsQuery,
} = enterpriseApiSlice
