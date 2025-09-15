/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { RootState } from '@services/redux/store'
import Config from 'react-native-config'
import { ReelsResponse } from '@Types/global.types'
import { baseQueryStream } from '@utils/baseQuery'
import { baseQueryRefresh } from '@utils/baseQueryWithReauth'
import { login, logout } from '../auth/authSlice'
import { logError } from '@utils/firebase'

const staggeredBaseQueryWithBailOut = retry(
  async (args: string | FetchArgs, streamApiSlice, extraOptions) => {
    const result = await fetchBaseQuery({
      baseUrl: `${Config.STREAMING_URL}/api`,
      prepareHeaders: (headers, { getState }) => {
        const tokens = (getState() as RootState).auth.tokens
        if (tokens) {
          headers.set('Authorization', `Bearer ${tokens.accessToken.token}`)
        }
        return headers
      },
    })(args, streamApiSlice, extraOptions)

    // bail out of re-tries immediately if unauthorized,
    // because we know successive re-retries would be redundant
    if (result.error?.status === 401) {
      retry.fail(result.error)
    }

    return result
  },
  {
    maxRetries: 3,
  }
)
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, store, extraOptions) => {
  let result = await baseQueryStream(args, store, extraOptions)
  const authState = (store.getState() as RootState).auth
  if (result?.error?.status === 401 && result?.error?.data?.code === 'TOKEN_EXPIRED') {
    if (!authState.tokens?.accessToken || !authState.tokens?.refreshToken) return result
    store.dispatch(login({ tokens: authState.tokens }))
    try {
      const refreshResult = await baseQueryRefresh(
        {
          url: 'v1/auth/refresh-tokens',
          method: 'POST',
        },
        store,
        extraOptions
      )
      if (refreshResult?.data) {
        store.dispatch(login({ tokens: refreshResult?.data.tokens }))
        result = await baseQueryStream(args, store, extraOptions)
      } else {
        if (extraOptions && extraOptions?.headers) {
          delete extraOptions?.headers['authorization']
        }
        store.dispatch(logout())
      }
    } catch (err) {
      if (extraOptions && extraOptions?.headers) {
        delete extraOptions?.headers['authorization']
      }
      logError(err)
      store.dispatch(logout())
    }
  }
  return result
}
export const streamApiSlice = createApi({
  reducerPath: 'streamapi',
  tagTypes: ['stream'],
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getReels: builder.infiniteQuery<
      ReelsResponse,
      {
        offerId?: string
        limit?: number
        categoryCode?: string[]
        orderBy?: string
        activityCode?: string[]
        subCategoryCode?: string[]
      },
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
          if (!lastPage.metadata.hasNextPage) return undefined
          return lastPageParam + 1
        },
      },
      query: ({ queryArg, pageParam }) => {
        const params = new URLSearchParams({ page: pageParam.toString() })
        if (queryArg.offerId) {
          params.append('offerId', queryArg.offerId)
        }
        if (queryArg.limit) {
          params.append('limit', queryArg.limit.toString())
        }
        if (queryArg.activityCode && queryArg.activityCode?.length) {
          queryArg.activityCode.forEach((cat) => params.append('activityCode[]', cat))
        }
        if (queryArg.categoryCode && queryArg.categoryCode?.length) {
          queryArg.categoryCode.forEach((cat) => params.append('categoryCode[]', cat))
        }
        if (queryArg.subCategoryCode && queryArg.subCategoryCode?.length) {
          queryArg.subCategoryCode.forEach((cat) => params.append('subCategoryCode[]', cat))
        }

        if (queryArg.orderBy) {
          params.append('orderBy', queryArg.orderBy)
        }
        return `v1/video-stream/find/all?${params.toString()}`
      },
      keepUnusedDataFor: 0,
    }),
    getReelsVideo: builder.query<
      ReelsResponse,
      {
        offerId?: string
        limit?: number
        categoryCode?: string[]
        orderBy?: string
        activityCode?: string[]
        subCategoryCode?: string[]
        page: number
      }
    >({
      query: ({
        activityCode,
        categoryCode,
        limit,
        offerId,
        page,
        orderBy,
        subCategoryCode,
      }) => {
        const params = new URLSearchParams({ page: page.toString() })
        if (offerId) {
          params.append('offerId', offerId)
        }
        if (limit) {
          params.append('limit', limit.toString())
        }
        if (activityCode && activityCode?.length) {
          activityCode.forEach((cat) => params.append('activityCode[]', cat))
        }
        if (categoryCode && categoryCode?.length) {
          categoryCode.forEach((cat) => params.append('categoryCode[]', cat))
        }
        if (subCategoryCode && subCategoryCode?.length) {
          subCategoryCode.forEach((cat) => params.append('subCategoryCode[]', cat))
        }

        if (orderBy) {
          params.append('orderBy', orderBy)
        }
        return `v1/video-stream/find/all?${params.toString()}`
      },
      keepUnusedDataFor: 0,
    }),
    getReelComments: builder.query({
      query: ({
        page,
        limit,
        videoId,
        commentId,
      }: {
        page: number
        limit: number
        videoId: string
        commentId?: string
      }) => {
        return {
          url: `v1/video-comment/find/all`,
          method: 'GET',
          params: { page, limit, videoId, commentId },
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['stream'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
    playReel: builder.query({
      query: ({ uuid }: { uuid: string }) => {
        return {
          url: `v1/video-stream/play/${uuid}`,
          method: 'GET',
        }
      },
      keepUnusedDataFor: 0,
      providesTags: ['stream'],
      extraOptions: {
        maxRetries: 3,
      },
    }),
    createVideo: builder.mutation({
      query: (data: any) => {
        return {
          url: 'v1/video-stream/create',
          method: 'POST',
          body: data,
          responseHandler: (response: { text: () => any }) => response.text(),
        }
      },
    }),
    createVideoComment: builder.mutation({
      query: (data: { videoId: string; content: string; parentCommentId?: string }) => {
        return {
          url: 'v1/video-comment/create',
          method: 'POST',
          body: data,
        }
      },
      invalidatesTags: (result, error, { videoId }) => [{ type: 'stream', id: videoId }],
    }),
    patchVideoComment: builder.mutation({
      query: (data: { id: string; content: string; videoId: string }) => {
        return {
          url: `v1/video-comment/${data.id}`,
          method: 'PATCH',
          body: { content: data.content },
        }
      },
      invalidatesTags: (result, error, { videoId }) => [{ type: 'stream', id: videoId }],
    }),
    removeVideo: builder.mutation({
      query: (id: string) => {
        return {
          url: `v1/video-stream/${id}`,
          method: 'DELETE',
        }
      },
      invalidatesTags: ['stream'],
    }),
    removeComment: builder.mutation({
      query: ({ id, videoId }) => {
        return {
          url: `v1/video-comment/${id}`,
          method: 'DELETE',
        }
      },
      invalidatesTags: (result, error, { videoId }) => [{ type: 'stream', id: videoId }],
    }),
  }),
})

export const {
  useGetReelsInfiniteQuery,
  usePlayReelQuery,
  useCreateVideoMutation,
  useRemoveVideoMutation,
  useCreateVideoCommentMutation,
  useGetReelCommentsQuery,
  usePatchVideoCommentMutation,
  useRemoveCommentMutation,
  useGetReelsVideoQuery
} = streamApiSlice
