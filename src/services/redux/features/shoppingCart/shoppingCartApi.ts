import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@utils/api'
import baseQueryWithReauth from '@utils/baseQueryWithReauth'

// const staggeredBaseQueryWithBailOut = retry(
//   async (args: string | FetchArgs, shoppingCartApiSlice, extraOptions) => {
//     const result = await fetchBaseQuery({
//       baseUrl: `${Config.BASE_URL}`,
//       prepareHeaders: (headers, { getState }) => {
//         const tokens = (getState() as RootState).auth.tokens

//         if (tokens) {
//           headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
//         }
//         return headers
//       },
//     })(args, shoppingCartApiSlice, extraOptions)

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

export const shoppingCartApiSlice = createApi({
  reducerPath: 'shoppingcartapi',
  tagTypes: ['cart'],

  baseQuery: axiosBaseQuery(),

  endpoints: (builder) => ({
    getShoppingCart: builder.query({
      query: () => ({
        url: `v1/cart`,
        method: 'GET',
      }),

      keepUnusedDataFor: 0,
      providesTags: ['cart'],
      extraOptions: {
        maxRetries: 10,
      },
    }),
    addOfferToCart: builder.mutation({
      query: ({ id, amount }: { id: number; amount: number }) => ({
        url: `v1/cart/add-offer/${id}?amount=${amount}`,
        method: 'POST',
      }),
      invalidatesTags: ['cart'],
    }),
    updateAmountToOffer: builder.mutation({
      query: ({ id, amount }: { id: string; amount: number }) => ({
        url: `v1/cart/update-offer-amount/${id}?amount=${amount}`,
        method: 'PUT',
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'cart', id }],
    }),
    removeOfferFromCart: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `v1/cart/remove-offer/${id}`,
        method: 'PUT',
      }),
      invalidatesTags: ['cart'],
    }),
  }),
})

export const {
  useGetShoppingCartQuery,
  useAddOfferToCartMutation,
  useUpdateAmountToOfferMutation,
  useRemoveOfferFromCartMutation,
} = shoppingCartApiSlice
