import { createApi } from '@reduxjs/toolkit/query/react'
import {
  FilterOffersSeller,
  infiniteQueryResponse,
  infiniteTopOffersResponse,
  infiniteTopStoreOffersResponse,
} from '@Types/global.types'
import { Offer } from '@Types/order.types'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'
// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, productApiSlice, extraOptions) => {
//     const tokens = (productApiSlice.getState() as RootState).auth.tokens
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, productApiSlice, extraOptions)
//     if (result.error?.status === 401) {
//       retry.fail(result.error)
//     }
//     return result
//   },
//   {
//     maxRetries: 3,
//   }
// )

export const productApiSlice = createApi({
  reducerPath: 'productapi',
  tagTypes: ['products'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    createProduct: builder.mutation({
      query: (formData: FormData) => ({
        url: 'v1/seller/offer',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['products'],
    }),
    likeProduct: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/offer/${id}/like`,
        method: 'PUT',
      }),
      invalidatesTags: ['products'],
    }),
    favoriteProduct: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/offer/${id}/favorite`,
        method: 'PUT',
      }),
      invalidatesTags: ['products'],
    }),

    deleteDeliveryOfferCompany: builder.mutation({
      query: ({ offerId, companyId }: { offerId: string; companyId: string }) => ({
        url: `v1/seller/offer/${offerId}/offer-delivery-company/${companyId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['products'],
    }),

    getFavoriteOffers: builder.infiniteQuery<
      infiniteQueryResponse<any>,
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
      query: ({ queryArg, pageParam }) => {
        const params = new URLSearchParams({
          page: pageParam.toString(),
          take: queryArg.take.toString(),
        })
        return {
          url: `v1/user/offer-favorites?${params.toString()}`,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getProductForSeller: builder.query({
      query: ({
        id,
        page,
        filterData,
      }: {
        id: string
        page: number
        filterData: FilterOffersSeller | null
      }) => ({
        url: `v1/seller/offer/store/${id}/offers?page=${page}`,
        method: 'GET',
        params: filterData,
      }),

      keepUnusedDataFor: 0,
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getTopStoreOffers: builder.infiniteQuery<
      infiniteTopStoreOffersResponse,
      {
        storeId: string
        limit: number
        sortBy?: 'DESC' | 'ASC'
        orderBy?: string
      },
      number // pageParam type
    >({
      // Configuration de la pagination
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
          // Arrêter si on atteint la dernière page
          if (lastPage.page >= lastPage.totalPages) return undefined
          return lastPageParam + 1
        },
      },

      // Requête GET paginée
      query: ({ pageParam, queryArg }) => {
        const { storeId, limit = 6, sortBy = 'DESC', orderBy } = queryArg
        const params = new URLSearchParams({
          page: pageParam.toString(),
          limit: limit.toString(),
          sortBy,
          orderBy: orderBy || 'updatedAt',
        })

        return {
          url: `v1/client/offer/store/${storeId}/active-offers?${params.toString()}`,
          method: 'GET',
        }
      },

      providesTags: ['products'],
    }),
    getPromos: builder.query<
      infiniteTopStoreOffersResponse,
      {
        id: string
        limit: number
        sortBy: string
      }
    >({
      // Configuration de la pagination

      // Requête GET paginée
      query: ({ id, limit = 10, sortBy }) => {
        const params = new URLSearchParams({
          limit: limit.toString(),
          sortBy,
        })
        return {
          url: `v1/promos/${id}/items?${params.toString()}&itemstatus=true`,
          method: 'GET',
        }
      },

      providesTags: ['products'],
    }),

    getTopProducts: builder.query({
      query: ({
        limit,
        category,
        activity,
        subCategory,
      }: {
        limit: number
        category?: string[]
        activity?: string[]
        subCategory?: string[]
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
        return {
          url: `v1/client/offer/top/${limit}?${params.toString()}`,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getTopOffers: builder.infiniteQuery<
      infiniteTopOffersResponse,
      {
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
        const { limit = 6, orderBy = 'DESC', category, activity, subCategory } = queryArg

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
          url: `v1/client/offer/top?${params.toString()}`,
          method: 'GET',
        }
      },

      providesTags: ['products'],
    }),

    getSellerProductById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/seller/offer/${id}`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    getSellerProductDetail: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/seller/offer/${id}/details`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    getProductById: builder.query({
      query: ({ id }: { id: string }) => ({
        url: `v1/client/offer/${id}`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    searchProducts: builder.query({
      query: ({ query }: { query: string }) => ({
        url: `v1/search/public/offers?query=${query}`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    getProductReviews: builder.query({
      query: ({ id, page }: { id: string; page: number }) => ({
        url: `v1/client/offer/${id}/reviews?page=${page}`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    getOfferDeliveryPrice: builder.query({
      query: ({
        offerId,
        wilayaId,
        communeId,
      }: {
        offerId: string
        wilayaId: string
        communeId: string
      }) => ({
        url: `v1/client/offer/${offerId}/wilaya/${wilayaId}/commune/${communeId}/price`,
        method: 'GET',
      }),
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    searchAllProducts: builder.query({
      query: ({
        category = [],
        activity = [],
        subCategory = [],
        page,
        sellerType = [],
      }: {
        category?: string[]
        page: number
        sellerType?: string[]
        subCategory?: string[]
        activity?: string[]
      }) => {
        const params = new URLSearchParams()
        if (page) {
          params.append('page', page.toString())
        }
        if (category && category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity && activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory && subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
        }
        if (sellerType.length > 0) {
          sellerType.forEach((type) => params.append('sellerType', type))
        }
        return {
          url: `v1/search/public/offers/?${params?.toString()}`,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['products'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    removeProduct: builder.mutation({
      query: ({ id }: { id: string | undefined }) => ({
        url: `v1/seller/offer/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['products'],
    }),

    enableProduct: builder.mutation({
      query: ({ id }: { id: string | undefined }) => ({
        url: `v1/seller/offer/${id}/enable`,
        method: 'PUT',
      }),
      invalidatesTags: ['products'],
    }),

    publishProduct: builder.mutation({
      query: ({ id }: { id: string | undefined }) => ({
        url: `v1/seller/offer/${id}/publish`,
        method: 'PUT',
      }),
      invalidatesTags: ['products'],
    }),

    updateProduct: builder.mutation({
      query: ({ formData, id }: { formData: FormData; id: string | undefined }) => {
        return {
          url: `/v1/seller/offer/${id}`,
          method: 'PUT',
          body: formData,
        }
      },
      invalidatesTags: ['products'],
    }),
    disableProduct: builder.mutation({
      query: ({ id }: { id: string | undefined }) => ({
        url: `v1/seller/offer/${id}/disable`,
        method: 'PUT',
      }),
      invalidatesTags: ['products'],
    }),
  }),
})

export const {
  useCreateProductMutation,
  useGetTopStoreOffersInfiniteQuery,
  useGetFavoriteOffersInfiniteQuery,
  useRemoveProductMutation,
  useEnableProductMutation,
  usePublishProductMutation,
  useDisableProductMutation,
  useUpdateProductMutation,
  useDeleteDeliveryOfferCompanyMutation,
  useGetSellerProductByIdQuery,
  useGetSellerProductDetailQuery,
  useGetProductByIdQuery,
  useGetTopProductsQuery,
  useGetTopOffersInfiniteQuery,
  useGetProductForSellerQuery,
  useGetOfferDeliveryPriceQuery,
  useLikeProductMutation,
  useFavoriteProductMutation,
  useGetProductReviewsQuery,
  useSearchProductsQuery,
  useSearchAllProductsQuery,
  useGetPromosQuery,
} = productApiSlice
