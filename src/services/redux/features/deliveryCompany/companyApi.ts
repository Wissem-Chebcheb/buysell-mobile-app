import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

export const companyApiSlice = createApi({
  reducerPath: 'companyapi',
  tagTypes: ['companies', 'company'],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getAllCompanies: builder.query({
      query: ({ filter }: { filter?: string }) => ({
        url: `v1/delivery-company`,
        method: 'GET',
        params: { filter },
      }),
      providesTags: ['companies'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    getCompanyById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/delivery-company/${id}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['company'],
    }),

    getCompanyBySellerId: builder.query({
      query: ({ sellerId }: { sellerId: string }) => ({
        url: `v1/delivery-company/seller/${sellerId}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['company'],
    }),

    getDeliveryPricing: builder.query({
      query: ({ companyId, sellerId }: { companyId: string; sellerId: string }) => ({
        url: `v1/delivery-company/seller/${sellerId}/company/${companyId}/pricing`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['company'],
    }),

    getCompanyByName: builder.query({
      query: ({ companyName }: { companyName: string }) => ({
        url: `v1/delivery-company/${companyName}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['company'],
    }),
  }),
})

export const {
  useGetAllCompaniesQuery,
  useGetCompanyByIdQuery,
  useGetCompanyBySellerIdQuery,
  useGetDeliveryPricingQuery,
  useGetCompanyByNameQuery,
} = companyApiSlice
