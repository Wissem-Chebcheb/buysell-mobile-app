import React, { useEffect, useState } from 'react'
import { TouchableWithoutFeedback, View } from 'react-native'
import { ShoppingCart } from 'lucide-react-native'
import colors from '@config/colors'
import { styles } from './style'
import { FavoriteBadgeProps } from '@Types/global.types'
import { useAddOfferToCartMutation } from '@services/redux/features/shoppingCart/shoppingCartApi'
import { ActivityIndicator } from 'react-native-paper'
import { checkAuthAndRedirect } from '@utils/general'
import { logError } from '@utils/firebase'

const FavoriteBadge: React.FC<FavoriteBadgeProps> = ({
  id,
  isInCart,
  loggedin,
  logoutBottomSheetRef,
}) => {
  const [isInCartState, setIsInCartState] = useState(isInCart ?? false)
  const [addOfferToCartMutation, { isLoading: addOfferToCartIsLoading }] =
    useAddOfferToCartMutation()
  useEffect(() => {
    setIsInCartState(isInCart ?? false)
  }, [isInCart])

  const handlePress = async () => {
    try {
      const isAUth = checkAuthAndRedirect(logoutBottomSheetRef, loggedin)
      if (!isAUth) return
      if (isAUth) {
        !isInCartState && setIsInCartState((prev) => !prev)
      }
      if (id) {
        if (!isInCartState) {
          // await removeOfferFromCartMutation({
          //   id: id,
          // }).unwrap()
          await addOfferToCartMutation({
            id: id,
            amount: 1,
          }).unwrap()
        }
      }
    } catch (error) {
      logError(error)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <View style={styles.shopContainer}>
        {addOfferToCartIsLoading ? (
          <ActivityIndicator size={20} color={colors.disabled} />
        ) : (
          <ShoppingCart
            size={20}
            color={isInCartState ? colors.mainColor : colors.disabled}
            fill={isInCartState ? colors.mainColor : colors.white}
            strokeWidth={1}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  )
}

export default FavoriteBadge
