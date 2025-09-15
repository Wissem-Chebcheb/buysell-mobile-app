import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import { UserUpdateRequest } from '@Types/auth.types'
import {
  infinitePromoOffersResponse,
  infinitePromoStoresResponse,
  infiniteQueryResponse,
  infiniteTopStoresResponse,
  SellerInfo,
} from '@Types/global.types'
import { SellerTypeEnum } from '@Types/supplier.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'
import Config from 'react-native-config'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, userApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens
//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, userApiSlice, extraOptions)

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

export const userApiSlice = createApi({
  reducerPath: 'userapi',
  tagTypes: ['profile'],
  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => ({ url: 'v1/user/profile', method: 'GET' }),
      providesTags: ['profile'],
    }),
    updateUserProfile: builder.mutation({
      query: (userData: UserUpdateRequest) => {
        return {
          url: 'v1/user',
          method: 'PUT',
          body: userData,
        }
      },
      invalidatesTags: ['profile'],
    }),
    setSellerFavorite: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/user/seller-favorites/${id}`,
        method: 'PUT',
      }),
      invalidatesTags: ['profile'],
    }),
    getTopStores: builder.query({
      query: ({
        limit,
        category,
        activity,
        subCategory,
        type,
      }: {
        limit: number
        category?: string[]
        activity?: string[]
        subCategory?: string[]
        type: string
      }) => {
        const params = new URLSearchParams()
        if (type) params.append('type', type)
        if (category && category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity && activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory && subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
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

    getTopStoresByType: builder.infiniteQuery<
      infiniteTopStoresResponse,
      {
        type: SellerTypeEnum
        limit: number
        orderBy?: 'DESC' | 'ASC'
        category?: string[]
        activity?: string[]
        subCategory?: string[]
      },
      number // pageParam type
    >({
      // Configuration de la pagination
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
          // Arrêter si on atteint la dernière page
          if (lastPage.currentPage >= lastPage.totalPages) return undefined
          return lastPageParam + 1
        },
      },

      // Requête GET paginée
      query: ({ pageParam, queryArg }) => {
        const { type, limit = 6, orderBy = 'DESC', category, activity, subCategory } = queryArg

        const params = new URLSearchParams({
          page: pageParam.toString(),
          limit: limit.toString(),
          orderBy,
        })

        if (category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }
        if (activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory?.length) {
          subCategory.forEach((sub) => params.append('subCategory[]', sub))
        }

        return {
          url: `v1/store/top/type/${type}?${params.toString()}`,
          method: 'GET',
        }
      },

      providesTags: ['profile'],
    }),

    getSellerFavorite: builder.infiniteQuery<
      infiniteQueryResponse<SellerInfo>,
      {
        take: number
      },
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) =>
          lastPageParam + 1,
      },
      query: ({ pageParam, queryArg }) => {
        const params = new URLSearchParams({
          page: pageParam.toString(),
          take: queryArg.take.toString(),
        })
        return { url: `v1/user/seller-favorites?${params.toString()}`, method: 'GET' }
      },
      providesTags: ['profile'],
    }),
    getNotifications: builder.query({
      query: ({
        page,
        amount,
        sortBy,
        receiverType,
      }: {
        page: number
        amount: number
        sortBy: string
        receiverType: string
      }) => ({
        url: `v1/notification`,
        method: 'GET',
        params: {
          page,
          amount,
          sortBy,
          receiverType: `${receiverType}`,
        },
      }),

      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    seeNotification: builder.mutation({
      query: ({ id }: { id: string }) => {
        return {
          url: `v1/notification/${id}/read`,
          method: 'PUT',
        }
      },
      invalidatesTags: ['profile'],
    }),
    generateOtp: builder.mutation({
      query: ({ phoneNumber, email }: { phoneNumber?: string; email?: string }) => {
        return {
          url: 'v1/otp/generate',
          method: 'POST',
          body: { phoneNumber, email },
        }
      },
      invalidatesTags: ['profile'],
    }),
    validateOtp: builder.mutation({
      query: ({ phoneNumber, otp }: { phoneNumber: string; otp: string }) => {
        return {
          url: 'v1/otp/validate',
          method: 'POST',
          body: { phoneNumber, otp },
        }
      },
      extraOptions: {},
    }),

    getUserAlerts: builder.query({
      query: ({ storeId }: { storeId: string }) => ({
        url: `v1/user/alerts`,
        params: { sellerId: storeId },
        method: 'GET',
      }),
      keepUnusedDataFor: 0,
      providesTags: ['profile'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
    getPromoItems: builder.infiniteQuery<
      infinitePromoStoresResponse,
      {
        limit: number
        sortBy: string
        slug: string
      },
      number // pageParam type
    >({
      // Configuration de la pagination
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
          // Arrêter si on atteint la dernière page
          if (lastPage.currentPage >= lastPage.totalPages) return undefined
          return lastPageParam + 1
        },
      },

      // Requête GET paginée
      query: ({ pageParam, queryArg }) => {
        const { limit = 10, sortBy, slug } = queryArg
        const params = new URLSearchParams({
          page: pageParam.toString(),
          limit: limit.toString(),
          sortBy,
        })

        return {
          url: `v1/promos/slug/${slug}?${params.toString()}&itemstatus=true`,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['profile'],
    }),
  }),
})

export const {
  useGetProfileQuery,
  useUpdateUserProfileMutation,
  useSetSellerFavoriteMutation,
  useGetSellerFavoriteInfiniteQuery,
  useGetNotificationsQuery,
  useSeeNotificationMutation,
  useGenerateOtpMutation,
  useValidateOtpMutation,
  useGetTopStoresQuery,
  useGetTopStoresByTypeInfiniteQuery,
  useGetUserAlertsQuery,
  useGetPromoItemsInfiniteQuery,
} = userApiSlice
