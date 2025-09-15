/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from '@reduxjs/toolkit/query/react'

import { SellerCustomerOrdersProps } from '@screens/seller/OrdersCustomerScreen/type'
import { CreateParcelDto } from '@Types/order.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, orderApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens
//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, orderApiSlice, extraOptions)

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

export const orderApiSlice = createApi({
  reducerPath: 'orderapi',
  tagTypes: ['order', 'parcel'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getUserOrders: builder.query({
      query: ({
        page,
        searchQuery,
        status,
      }: {
        page: number
        searchQuery?: string
        status: string[]
      }) => {
        const baseUrl = 'v1/client/order'
        const searchParams =
          searchQuery && searchQuery !== ''
            ? `?searchQuery=${searchQuery}&page=${page}&status=${status.join(',')}`
            : `?page=${page}&status=${status.join(',')}`
        return {
          url: baseUrl + searchParams,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    getSellerTasks: builder.query({
      query: ({
        sellerId,
        amount,
        page,
        orderBy,
        status,
      }: {
        sellerId: string
        amount: number
        page: number
        orderBy: 'DESC' | 'ASC'
        status?: string
      }) => ({
        url: `v1/seller/order/tasks`,
        method: 'GET',
        params: { sellerId, amount, page, orderBy, status },
      }),

      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    getSellerOrders: builder.query({
      query: ({
        sellerId,
        userIds,
        wilayaCodes,
        status,
        orderShowType,
        page,
        orderBy,
      }: {
        status: string[]
        sellerId: string
        orderBy: string
        userIds?: string
        wilayaCodes?: string
        orderShowType?: 'in_progress' | 'done'
        page: number
      }) => {
        const baseUrl = `v1/seller/order?orderBy=${orderBy}&sellerId=${sellerId}&status=${status.join(',')}&page=${page}`
        const userIdsParam = userIds ? `&userDiscIds[]=${userIds}` : ''
        const wilayaCodesParam = wilayaCodes ? `&wilayaCodes[]=${wilayaCodes}` : ''
        const orderShowTypeParam = orderShowType ? `&orderShowType=${orderShowType}` : ''
        return {
          url: baseUrl + userIdsParam + wilayaCodesParam + orderShowTypeParam,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 1,
      },
    }),

    getSellerOrdersByStatus: builder.query({
      query: ({ sellerId, status }: { sellerId: string; status: string }) => ({
        url: `v1/seller/order?sellerId=${sellerId}&status[]=${status}`,
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    getStoreByCustomerStatusOrders: builder.query({
      query: ({
        storeId,
        customerId,
        status,
        page,
        prioritizedCommandId,
      }: SellerCustomerOrdersProps) => ({
        url: `v1/seller/order/store/${storeId}/client/${customerId}/mobile`,
        method: 'GET',
        params: { page, status, prioritizedOrderId: prioritizedCommandId },
      }),
      providesTags: ['order'],
      keepUnusedDataFor: 0,
    }),
    getUserDetailOrderById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/order/${id}`,
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    getSellerCustomers: builder.query({
      query: ({
        sellerId,
        page,
        amount,
      }: {
        sellerId: string
        page?: number
        amount?: number
      }) => ({
        url: `v1/seller/order/clients`,
        method: 'GET',
        params: { sellerId: sellerId, page },
      }),
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
    getSellerCompletedCustomers: builder.query({
      query: ({
        sellerId,
        page,
        amount,
        searchQuery,
        searchCriteria,
        sort,
      }: {
        sellerId: string
        page?: number
        amount?: number
        searchQuery?: string
        searchCriteria: any
        sort?: { order: string; orderBy: string }
      }) => {
        let params = { page, take: amount }
        if (sort && sort.order && sort.orderBy) {
          params = { ...params, order: sort.order, orderBy: sort.orderBy }
        }
        if (searchQuery && searchQuery !== '') {
          params = { ...params, keyword: searchQuery }
        }

        return {
          url: `v1/seller/order/store/${sellerId}/clients-with-completed-orders`,
          method: 'POST',
          params: params,
          body: { searchCriteria },
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    getSellerDetailOrderById: builder.query({
      query: ({ id, sellerId }: { id: string; sellerId: string }) => ({
        url: `v1/seller/order/${id}/store/${sellerId}`,
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['order'],
      extraOptions: {
        maxRetries: 3,
      },
    }),

    createCommand: builder.mutation({
      query: ({ IdsList, addressId }: { IdsList: any[]; addressId?: string }) => {
        return {
          url: 'v1/client/order',
          method: 'POST',
          body: {
            offersIdsList: IdsList,
            addressId: addressId ? addressId : undefined,
          },
        }
      },
      invalidatesTags: ['order'],
    }),

    sendOrderSeller: builder.mutation({
      query: ({ orderId, sellerId }: { orderId: string; sellerId: string }) => {
        return {
          url: 'v1/seller/order/send',
          method: 'PUT',
          body: { orderId, sellerId },
        }
      },
      invalidatesTags: ['order'],
    }),
    receivedOrderSeller: builder.mutation({
      query: ({ orderId, sellerId }: { orderId: string; sellerId: string }) => {
        return {
          url: 'v1/seller/order/receive',
          method: 'PUT',
          body: { orderId, sellerId },
        }
      },
      invalidatesTags: ['order'],
    }),

    acceptOrderSeller: builder.mutation({
      query: ({ orderId, sellerId }: { orderId: string; sellerId: string }) => ({
        url: 'v1/seller/order/accept',
        method: 'PUT',
        body: { orderId, sellerId },
      }),
      invalidatesTags: ['order'],
    }),

    deliverOrderSeller: builder.mutation({
      query: ({ orderId, sellerId }: { orderId: string; sellerId: string }) => ({
        url: 'v1/seller/order/deliver',
        method: 'PUT',
        body: { orderId, sellerId },
      }),
      invalidatesTags: ['order'],
    }),

    rejectOrderSeller: builder.mutation({
      query: ({
        orderId,
        sellerId,
        reason,
      }: {
        orderId: string
        sellerId: string
        reason: string
      }) => ({
        url: 'v1/seller/order/reject',
        method: 'PUT',
        body: { orderId, sellerId, reason },
      }),
      invalidatesTags: ['order'],
    }),
    updateStatusOrdersSeller: builder.mutation({
      query: ({
        ordersId,
        reason,
        status,
      }: {
        ordersId: string[]
        reason?: string
        status: string
      }) => {
        return {
          url: 'v1/seller/order/process-multiple',
          method: 'PUT',
          body: { ordersId, reason, status },
        }
      },
      invalidatesTags: ['order'],
    }),

    completeUserCommand: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/order/${id}/complete`,
        method: 'PUT',
      }),
      invalidatesTags: ['order'],
    }),

    reviewUserCommand: builder.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `v1/client/order/${id}/review`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['order'],
    }),

    cancelUserCommand: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/order/${id}/cancel`,
        method: 'DELETE',
      }),
      invalidatesTags: ['order'],
    }),
    createParcel: builder.mutation({
      query: ({ parcels, sellerId }: { parcels: CreateParcelDto[]; sellerId: string }) => {
        return {
          url: `v1/parcel/seller/${sellerId}`,
          method: 'POST',
          body: { parcels },
        }
      },
      invalidatesTags: ['parcel'],
    }),
    getParcels: builder.query({
      query: ({ sellerId, page }: { sellerId: string; page: number }) => ({
        url: `v1/parcel/seller/${sellerId}/orders-status?page=${page}`,
        method: 'GET',
      }),
      providesTags: ['parcel'],
      keepUnusedDataFor: 0,
      extraOptions: {
        maxRetries: 1,
      },
    }),
    getParcelByOrder: builder.query({
      query: ({ orderId }: { orderId: string }) => ({
        url: `v1/parcel/order/${orderId}`,
        method: 'GET',
      }),
      providesTags: ['parcel'],
      keepUnusedDataFor: 0,
      extraOptions: {
        maxRetries: 1,
      },
    }),
    getSlipTracking: builder.query({
      query: ({
        trackingId,
        sellerId,
        size,
      }: {
        trackingId: string | null
        sellerId: string
        size: 'small' | 'large'
      }) => ({
        url: `v1/parcel/seller/${sellerId}/tracking/${trackingId}/size/${size}/slip`,
        method: 'GET',
        responseHandler: 'arrayBuffer',
      }),
      providesTags: ['parcel'],
      keepUnusedDataFor: 0,
      extraOptions: {
        maxRetries: 1,
      },
    }),
  }),
})

export const {
  useGetUserOrdersQuery,
  useGetSellerTasksQuery,
  useGetSellerOrdersQuery,
  useGetSellerOrdersByStatusQuery,
  useGetSellerCustomersQuery,
  useGetSellerCompletedCustomersQuery,
  useCreateCommandMutation,
  useGetUserDetailOrderByIdQuery,
  useGetSellerDetailOrderByIdQuery,
  useCompleteUserCommandMutation,
  useReviewUserCommandMutation,
  useCancelUserCommandMutation,
  useSendOrderSellerMutation,
  useAcceptOrderSellerMutation,
  useDeliverOrderSellerMutation,
  useRejectOrderSellerMutation,
  useGetStoreByCustomerStatusOrdersQuery,
  useUpdateStatusOrdersSellerMutation,
  useCreateParcelMutation,
  useGetParcelsQuery,
  useGetParcelByOrderQuery,
  useGetSlipTrackingQuery,
  useReceivedOrderSellerMutation,
} = orderApiSlice
