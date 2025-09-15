import { createApi } from '@reduxjs/toolkit/query/react'
import { SellerDeliveryCompanyInput } from '@Types/delivery.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

export const sellerDeliveryCompanyApiSlice = createApi({
  reducerPath: 'sellerDeliveryCompanyapi',
  tagTypes: ['sellerDeliveryCompanies', 'sellerDeliveryCompany'],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getAllSellerDeliveryCompanies: builder.query({
      query: () => ({
        url: `v1/seller-delivery-company/all`,
        method: 'GET',
      }),
      providesTags: ['sellerDeliveryCompanies'],
      keepUnusedDataFor: 0,
      extraOptions: {
        maxRetries: 3,
      },
    }),

    getSellerDeliveryCompanyById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/seller-delivery-company/${id}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['sellerDeliveryCompany'],
    }),

    getSellerDeliveryCompanyBySellerId: builder.query({
      query: ({ sellerId }: { sellerId: string }) => ({
        url: `v1/seller-delivery-company/seller/${sellerId}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['sellerDeliveryCompanies'],
    }),

    getCheckMeansDeliveryCompany: builder.query({
      query: ({ sellerId }: { sellerId: string }) => ({
        url: `v1/seller-delivery-company/seller/${sellerId}/check-means-delivery`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['sellerDeliveryCompanies'],
    }),

    createSellerDeliveryCompany: builder.mutation({
      query: ({ data }: { data: SellerDeliveryCompanyInput }) => ({
        url: 'v1/seller-delivery-company',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['sellerDeliveryCompanies'],
    }),

    updateSellerDeliveryCompany: builder.mutation({
      query: ({ id, data }: { id: string; data: SellerDeliveryCompanyInput }) => ({
        url: `v1/seller-delivery-company/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['sellerDeliveryCompany', 'sellerDeliveryCompanies'],
    }),

    toggleActivatedDeliveryCompany: builder.mutation({
      query: ({ id, active }: { id: string; active: boolean }) => ({
        url: `v1/seller-delivery-company/${id}/status/${active}`,
        method: 'PUT',
      }),
      invalidatesTags: ['sellerDeliveryCompany', 'sellerDeliveryCompanies'],
    }),

    deleteSellerDeliveryCompany: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/seller-delivery-company/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['sellerDeliveryCompanies'],
    }),
  }),
})

export const {
  useGetAllSellerDeliveryCompaniesQuery,
  useGetSellerDeliveryCompanyByIdQuery,
  useGetSellerDeliveryCompanyBySellerIdQuery,
  useGetCheckMeansDeliveryCompanyQuery,
  useCreateSellerDeliveryCompanyMutation,
  useUpdateSellerDeliveryCompanyMutation,
  useDeleteSellerDeliveryCompanyMutation,
  useToggleActivatedDeliveryCompanyMutation,
} = sellerDeliveryCompanyApiSlice
