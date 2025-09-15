import { createApi } from '@reduxjs/toolkit/query/react'
import {
  infiniteQueryResponse,
  infiniteResponseOffers,
  infiniteResponseStores,
  searchResponse,
} from '@Types/global.types'
import { axiosBaseQuery } from '@utils/api'

import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, searchApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, searchApiSlice, extraOptions)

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

export const searchApiSlice = createApi({
  reducerPath: 'searchapi',
  tagTypes: ['search'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    searchAllProducts1: builder.infiniteQuery<
      infiniteResponseOffers,
      {
        category?: string[]
        sellerType?: string[]
        subCategory?: string[]
        activity?: string[]
      },
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
          if (lastPage.page < lastPage.totalPages) {
            return lastPage.page + 1
          }
          return undefined
        },
      },
      query: ({ pageParam, queryArg }) => {
        const params = new URLSearchParams()
        params.append('page', pageParam.toString())
        const { activity, category, subCategory } = queryArg
        if (category && category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity && activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory && subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
        }
        if (queryArg.sellerType && queryArg.sellerType.length > 0) {
          queryArg.sellerType.forEach((type) => params.append('sellerType', type))
        }
        return {
          url: `v1/search/public/offers/?${params?.toString()}`,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['search'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    searchStoresAndProducts: builder.query({
      query: (data) => {
        return {
          url: `v1/search/public/stores-and-offers?${data}`,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['search'],
      extraOptions: {
        maxRetries: 10,
      },
    }),

    searchAllStores: builder.query({
      query: ({
        category,
        activity,
        page,
        orderBy,
        subCategory,
      }: {
        category?: string[]
        activity?: string[]
        subCategory?: string[]
        page: number
        orderBy?: string
      }) => {
        const params = new URLSearchParams({
          page: page.toString(),
        })
        if (category && category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
        }
        if (orderBy) {
          params.append('order', orderBy)
        }
        return {
          url: `v1/search/public/stores/?${params.toString()}`,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['search'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    searchAllStoresPaginate: builder.infiniteQuery<
      infiniteResponseStores,
      {
        category?: string[]
        activity?: string[]
        subCategory?: string[]
        orderBy?: string
      },
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
          if (lastPage.page < lastPage.totalPages) {
            return lastPage.page + 1
          }
          return undefined
        },
      },
      query: ({ pageParam, queryArg }) => {
        const params = new URLSearchParams({
          page: pageParam.toString(),
        })
        const { activity, category, subCategory, orderBy } = queryArg
        if (category && category?.length) {
          category.forEach((cat) => params.append('category[]', cat))
        }

        if (activity?.length) {
          activity.forEach((act) => params.append('activity[]', act))
        }
        if (subCategory?.length) {
          subCategory.forEach((act) => params.append('subCategory[]', act))
        }
        if (orderBy) {
          params.append('order', orderBy)
        }
        return {
          url: `v1/search/public/stores/?${params.toString()}`,
          method: 'GET',
        }
      },

      keepUnusedDataFor: 0,
      providesTags: ['search'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
  }),
})

export const {
  useSearchAllProducts1InfiniteQuery,
  useSearchAllStoresQuery,
  useSearchStoresAndProductsQuery,
  useSearchAllStoresPaginateInfiniteQuery,
} = searchApiSlice
