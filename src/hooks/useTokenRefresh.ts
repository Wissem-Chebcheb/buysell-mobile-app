import { logError } from '@utils/firebase'
import { useRefreshTokenMutation } from '../services/redux/features/auth/authApi'
import { TokensType } from '@Types/auth.types'

export const useTokenRefresh = () => {
  const [refreshToken] = useRefreshTokenMutation()
  const refreshTokens = async ({ tokens }: { tokens: TokensType }) => {
    try {
      const result = await refreshToken({ refreshToken: tokens.refreshToken.token }).unwrap() // Unwrap to handle results cleanly
      return result // Return refreshed tokens or any data needed
    } catch (error) {
      logError(error)
      // dispatch(logout()) // Logout user on failure
      throw error // Re-throw to propagate if needed
    }
  }

  return { refreshTokens }
}
