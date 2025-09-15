import colors from '@config/colors'
import { Flag, Heart, Share2 } from 'lucide-react-native'
import { Pressable, View } from 'react-native'
import styles from './style'
import { useSetSellerFavoriteMutation } from '@services/redux/features/user/userApi'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ParamListBase } from '@react-navigation/native'
import { checkAuthAndRedirect } from '@utils/general'
import { ActivityIndicator } from 'react-native-paper'
import { RefObject } from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import { logError } from '@utils/firebase'

const BadgesContainer = ({
  id,
  setFavoriteSellerMutation,
  star,
  setStar,
  navigation,
  loggedin,
  loadingIcon,
  logoutBottomSheetRef,
  handleOpenFlag,
}: {
  id: string
  setFavoriteSellerMutation: ReturnType<typeof useSetSellerFavoriteMutation>[0]
  star: boolean
  setStar?: React.Dispatch<React.SetStateAction<boolean>>
  navigation: NativeStackNavigationProp<ParamListBase>
  loggedin?: boolean
  loadingIcon?: boolean
  logoutBottomSheetRef: RefObject<BottomSheet> | null
  handleOpenFlag?: () => void
}) => {
  const handlePress = async () => {
    const isAuth = checkAuthAndRedirect(logoutBottomSheetRef, loggedin)
    if (!isAuth) return
    try {
      setStar && setStar((prev) => !prev)

      await setFavoriteSellerMutation({ id: id }).unwrap()
    } catch (error) {
      logError(error)
      setStar && setStar((prev) => !prev)
      logError(error)
    }
  }
  return (
    <View style={styles.badgesContainer}>
      <Pressable style={styles.badge} onPress={handlePress}>
        {loadingIcon ? (
          <ActivityIndicator size={20} color={colors.disabled} />
        ) : (
          <Heart
            size={24}
            color={star ? 'none' : colors.drak}
            fill={star ? colors.notificationColor : 'none'}
          />
        )}
      </Pressable>
      <Pressable style={styles.badge} onPress={handleOpenFlag}>
        <Flag size={24} color={colors.drak} />
      </Pressable>
      {/* <Pressable style={styles.badge} onPress={handleOpenFlag}>
        <Share2 size={24} color={colors.drak} />
      </Pressable> */}
      {/* <Pressable style={styles.badge}>
        <Flag size={24} color={colors.drak} />
      </Pressable> */}
    </View>
  )
}

export default BadgesContainer
