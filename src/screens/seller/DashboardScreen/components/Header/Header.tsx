/* eslint-disable @typescript-eslint/no-explicit-any */
import NotificationIcon from '@components/NotificationIcon'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import styles from '../../style'
import { Image, StyleSheet, View } from 'react-native'
import { useAlerts } from '@hooks/useAlerts'
import { BadgeCheck, Star } from 'lucide-react-native'
import Animated, { FadeInDown, FadeInLeft } from 'react-native-reanimated'

const RatingItem = ({ value }: { value: number }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
    <Star size={10} color={colors.disabled} strokeWidth={1} fill={colors.primary} />
    <Body.B12 text={value} fontWeight={'SemiBold'} color={colors.goodBlack} />
  </View>
)

const Header = ({
  tradName,
  address,
  navigation,
  profilePath,
  ratingSeller,
  isStoreVerified,
}: {
  tradName: string | undefined
  address: string | undefined
  navigation: any
  profilePath: string
  ratingSeller: number
  isStoreVerified: boolean
}) => {
  const { messagesCount, notificationsCount, loggedin, isLoadingAlerts } = useAlerts()
  return (
    <View
      style={{
        backgroundColor: colors.white,
        paddingHorizontal: 16,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Animated.View
        entering={FadeInLeft.delay(400).duration(700).springify().damping(8)}
        style={stylesHeader.storeCard}
      >
        {profilePath && <Image source={{ uri: profilePath }} style={stylesHeader.logo} />}
        <View>
          <View style={stylesHeader.detailRow}>
            <Body.B16 text={tradName + ''} color={colors.goodBlack} />
            {isStoreVerified && (
              <BadgeCheck size={18} color={colors.white} fill={colors.goodGreen} />
            )}
          </View>
          <View style={stylesHeader.detailRow}>
            <Body.B12 text={address + ''} color={colors.disabled} />
            <RatingItem value={ratingSeller} />
          </View>
        </View>
      </Animated.View>
      <Animated.View
        entering={FadeInLeft.delay(400).duration(700).springify().damping(8)}
        style={styles.notificationContainer}
      >
        <NotificationIcon
          icon="message"
          count={messagesCount}
          loggedin={loggedin}
          isLoadingAlerts={isLoadingAlerts}
          onPress={() => navigation.navigate('Message')}
        />

        <NotificationIcon
          icon="bell"
          count={notificationsCount}
          loggedin={loggedin}
          isLoadingAlerts={isLoadingAlerts}
          onPress={() => navigation.navigate('Notification')}
        />
      </Animated.View>
    </View>
  )
}

const stylesHeader = StyleSheet.create({
  storeCard: {
    gap: 10,
    flexDirection: 'row',
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    borderColor: colors.borders,
    borderWidth: 1,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
})
export default Header
