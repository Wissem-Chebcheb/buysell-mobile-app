import React, { useEffect, useRef, useState } from 'react'
import { TouchableWithoutFeedback, View } from 'react-native'
import { Heart } from 'lucide-react-native'
import colors from '@config/colors'
import { createCardStyles } from './style'
import { FavoriteBadgeProps } from '@Types/global.types'
import { useFavoriteProductMutation } from '@services/redux/features/product/productApi'
import { useSetSellerFavoriteMutation } from '@services/redux/features/user/userApi'
import { checkAuthAndRedirect } from '@utils/general'
import { ActivityIndicator } from 'react-native-paper'
import { logError } from '@utils/firebase'

const FavoriteBadge: React.FC<FavoriteBadgeProps> = ({
  id,
  sellerId,
  initialStar = false,
  onPress,
  isLeft,
  isFavorited,
  logoutBottomSheetRef,
  loggedin,
}) => {
  const styles = createCardStyles(isLeft)
  const [star, setStar] = useState<boolean>(isFavorited ?? initialStar)
  const [favoriteProductMutation, { isLoading: favoriteLoading }] =
    useFavoriteProductMutation()
  const [setSellerFavoriteMutation, { isLoading: loadingSellerFavorite }] =
    useSetSellerFavoriteMutation()

  // 🔹 Ref pour cooldown
  const lastPressRef = useRef<number>(0)
  const COOLDOWN_MS = 1500

  const handlePress = async () => {
    const now = Date.now()
    if (now - lastPressRef.current < COOLDOWN_MS) {
      return
    }
    lastPressRef.current = now

    try {
      const isAuth = checkAuthAndRedirect(logoutBottomSheetRef, loggedin)
      if (!isAuth) return
      if (isAuth) {
        setStar((prev) => !prev)
      }
      if (id) {
        await favoriteProductMutation({ id }).unwrap()
      }
      if (sellerId) {
        await setSellerFavoriteMutation({ id: sellerId }).unwrap()
      }
      if (onPress) {
        onPress()
      }
    } catch (error) {
      logError(error)
      // Revert UI si erreur
      setStar((prev) => !prev)
    }
  }

  useEffect(() => {
    setStar(isFavorited ?? false)
  }, [isFavorited])

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <View style={styles.heartContainer}>
        {favoriteLoading || loadingSellerFavorite ? (
          <ActivityIndicator size={20} color={colors.disabled} />
        ) : (
          <Heart
            size={20}
            color={star ? 'none' : colors.disabled}
            strokeWidth={1}
            fill={star ? colors.notificationColor : 'none'}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  )
}

export default FavoriteBadge
