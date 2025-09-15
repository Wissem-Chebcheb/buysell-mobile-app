import { createApi } from '@reduxjs/toolkit/query/react'
import { DeliveryItem } from '@Types/delivery.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

export const personalDeliveryApiSlice = createApi({
  reducerPath: 'personalDeliveryapi',
  tagTypes: ['personalDelivery'],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getPersonalDeliveryById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/personal-delivery/${id}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['personalDelivery'],
    }),

    getPersonalDeliveryBySellerId: builder.query({
      query: ({ sellerId }: { sellerId: string }) => ({
        url: `v1/personal-delivery/seller/${sellerId}`,
        method: 'GET',
      }),
      extraOptions: {
        maxRetries: 3,
      },
      providesTags: ['personalDelivery'],
    }),

    createPersonalDelivery: builder.mutation({
      query: ({ sellerId, data }: { sellerId: string; data: DeliveryItem[] }) => ({
        url: `v1/personal-delivery/seller/${sellerId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['personalDelivery'],
    }),

    updatePersonalDelivery: builder.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `v1/personal-delivery/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['personalDelivery'],
    }),

    updateCreatePersonalDeliveryBySellerId: builder.mutation({
      query: ({ sellerId, data }: { sellerId: string; data: DeliveryItem[] }) => ({
        url: `v1/personal-delivery/seller/${sellerId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['personalDelivery'],
    }),

    toggleActivatedPersonalDelivery: builder.mutation({
      query: ({ sellerId, active }: { sellerId: string; active: boolean }) => ({
        url: `v1/personal-delivery/seller/${sellerId}/status/${active}`,
        method: 'PUT',
      }),
      invalidatesTags: ['personalDelivery'],
    }),

    deletePersonalDelivery: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/personal-delivery/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['personalDelivery'],
    }),

    deletePersonalDeliveryBySellerId: builder.mutation({
      query: ({ sellerId }: { sellerId: string }) => ({
        url: `v1/personal-delivery/seller/${sellerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['personalDelivery'],
    }),
  }),
})

export const {
  useGetPersonalDeliveryByIdQuery,
  useGetPersonalDeliveryBySellerIdQuery,
  useCreatePersonalDeliveryMutation,
  useUpdatePersonalDeliveryMutation,
  useUpdateCreatePersonalDeliveryBySellerIdMutation,
  useDeletePersonalDeliveryMutation,
  useDeletePersonalDeliveryBySellerIdMutation,
  useToggleActivatedPersonalDeliveryMutation,
} = personalDeliveryApiSlice
