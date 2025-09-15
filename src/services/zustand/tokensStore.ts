import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface TokensType {
  accessToken: string
  refreshToken: string
  fcmToken: string
}

interface TokensState {
  tokens: TokensType | null
  setTokens: (tokens: Partial<TokensType> | null) => void
}

export const useTokensStore = create<TokensState>()(
  persist(
    (set) => ({
      tokens: null,
      setTokens: (tokens: Partial<TokensType> | null) =>
        set(
          (state) =>
            ({
              ...state,
              tokens: { ...state.tokens, ...tokens },
            }) as TokensState
        ),
    }),
    {
      name: 'tokens-store', // key for localStorage
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)
