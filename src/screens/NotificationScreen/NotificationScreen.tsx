/* eslint-disable @typescript-eslint/no-explicit-any */
import { FlatList, ActivityIndicator, View, Image, RefreshControl } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import AppleLogo from '@assets/png/apple.png'
import NotificationCard from './components/NotificationCard'
import styles from './style'
import colors from '@config/colors'
import { formatMonth } from '@utils/format'
import EmptyBox from '@assets/png/nonotif.png'
import Body from '@components/Text/Body'
import ItemFooter from '@components/ItemFooter'
import useNotificationScreenPresenter from './NotificationScreen.presenter'
import { formatTimeAgo } from '@utils/general'
import i18next from 'i18next'

const NotificationScreen: React.FC<{ navigation: NavigationProp<ParamListBase> }> = (
  navigation
) => {
  const {
    notifications,
    isLoading,
    isFetching,
    navigateTo,
    NotificationsRefetch,
    loadMore,
    t,
    forceLoading,
  } = useNotificationScreenPresenter({
    ...navigation,
  })

  if (forceLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size={'large'} color={colors.primary} />
      </View>
    )
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.messageContainer}>
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.notification_id}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          style={{ width: '100%' }}
          contentContainerStyle={notifications?.length === 0 && { flex: 1 }}
          renderItem={({ item }) => (
            <Animated.View
              entering={FadeInDown.delay(250).duration(600).springify().damping(12)}
            >
              <NotificationCard
                key={item?.notification_id}
                logo={AppleLogo}
                title={item?.notification_title[i18next.language]}
                message={item?.notification_content[i18next.language]}
                time={formatTimeAgo(item?.notification_created_at, i18next.language)}
                notification={!item?.notification_seen_at}
                onPress={() =>
                  navigateTo({
                    ...item,
                    notification_seen_at: item?.notification_seen_at ?? undefined,
                    notification_id: item?.notification_id ?? undefined,
                    order_id: item?.order_id ?? undefined,
                    user_id: item?.user_id ?? undefined,
                    order_status: item?.order_status ?? undefined,
                    notification_type: item?.notification_type ?? undefined,
                  })
                }
                type={item?.notification_type}
              />
            </Animated.View>
          )}
          refreshControl={
            <RefreshControl
              colors={[colors.mainColor]}
              tintColor={colors.mainColor}
              refreshing={isLoading}
              onRefresh={NotificationsRefetch}
            />
          }
          onEndReached={loadMore}
          ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
          ListHeaderComponent={() => <View style={{ height: 2 }} />}
          ListFooterComponent={() => ItemFooter({ isFetching, isLoading })}
          ListEmptyComponent={() =>
            !isLoading &&
            !isFetching &&
            !forceLoading &&
            notifications?.length === 0 && (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <Image source={EmptyBox} />
                <Body.B16
                  text={t('empty.no_notif')}
                  color={colors.goodBlack}
                  textAlign="center"
                  fontWeight={'Bold'}
                />
                <Body.B14 color={colors.disabled} text={t('empty.empty_notif')} />
              </View>
            )
          }
        />
      </View>
    </View>
  )
}

export default NotificationScreen
