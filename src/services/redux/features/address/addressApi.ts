import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import type { FetchArgs } from '@reduxjs/toolkit/query'
import { RootState } from '@services/redux/store'
import Config from 'react-native-config'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'
import { axiosBaseQuery } from '@utils/api'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, addressApiSlice, extraOptions) => {
//     const tokens = (addressApiSlice.getState() as RootState).auth.tokens
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, addressApiSlice, extraOptions)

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

export const addressApiSlice = createApi({
  reducerPath: 'addressapi',
  tagTypes: ['addresses', 'address'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getAllAddresses: builder.query({
      query: () => ({ url: 'v1/delivery-address', method: 'GET' }),
      // extraOptions: {
      //   maxRetries: 3,
      // },
      providesTags: ['addresses'],
    }),
    getOneAddress: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/delivery-address/${id}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['address'],
    }),
    createAddress: builder.mutation({
      query: ({ data }: { data: any }) => ({
        url: 'v1/delivery-address',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['addresses'],
    }),
    updateAddress: builder.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `v1/delivery-address/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['addresses'],
    }),
    deleteAddress: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/delivery-address/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['addresses'],
    }),
    updateDefaultAddress: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/delivery-address/${id}/set-default`,
        method: 'PATCH',
      }),
      invalidatesTags: ['addresses'],
    }),
  }),
})

export const {
  useGetAllAddressesQuery,
  useGetOneAddressQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useUpdateDefaultAddressMutation,
} = addressApiSlice
