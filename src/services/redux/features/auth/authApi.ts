import { createApi } from '@reduxjs/toolkit/query/react'
import { UserRes, UserUpdateRequest } from '@Types/auth.types'
import { axiosBaseQuery } from '@utils/api'

import baseQueryWithReauth from '@utils/baseQueryWithReauth'

export const authApiSlice = createApi({
  reducerPath: 'authapi',
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    signIn: builder.mutation({
      query: ({
        username,
        token,
        provider,
        fcmToken,
      }: {
        username: string
        token: string
        provider: 'phone' | 'google_com' | 'email'
        fcmToken?: string | null
      }) => ({
        url: 'v1/auth/login',
        method: 'POST',
        body: {
          username,
          token,
          provider,
        },
        headers: {
          'Content-Type': 'application/json',
          // authorization: `Bearer ${authTokens.firebaseToken}`,
          fcmToken: `${fcmToken}`,
        },
      }),
      extraOptions: {},
    }),
    // signIn: builder.mutation<UserRes, { firebaseToken: string; fcmToken: string }>({
    //   query: (authTokens: { firebaseToken: string; fcmToken: string }) => ({
    //     url: 'auth/signin',
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //       authorization: `Bearer ${authTokens.firebaseToken}`,
    //       fcmtoken: `${authTokens.fcmToken}`,
    //     },
    //   }),
    //   extraOptions: {},
    // }),
    signUp: builder.mutation({
      query: (userData: UserUpdateRequest, fcmToken?: string | null) => ({
        url: 'v1/user',
        method: 'POST',
        body: userData,
        headers: {
          'Content-Type': 'application/json',
          fcmToken: `${fcmToken}`,
        },
      }),
    }),
    logout: builder.mutation({
      query: (fcmToken?: string | null) => ({
        url: 'v1/user',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          fcmToken: `${fcmToken}`,
        },
      }),
    }),
    generateMsg: builder.mutation<UserRes, { phoneNumber?: string }>({
      query: ({ phoneNumber }: { phoneNumber?: string }) => ({
        url: 'v1/otp/generate',
        method: 'POST',
        data: phoneNumber,
      }),
      extraOptions: {},
    }),
    refreshToken: builder.mutation({
      query: ({ refreshToken }: { refreshToken: string }) => ({
        url: 'v1/auth/refresh-tokens',
        method: 'POST',
        body: { refreshToken },
      }),
    }),
  }),
})

export const {
  useSignInMutation,
  useGenerateMsgMutation,
  useRefreshTokenMutation,
  useSignUpMutation,
  useLogoutMutation,
} = authApiSlice
