/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, Image, FlatList, RefreshControl } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import Animated, { FadeInDown } from 'react-native-reanimated'
import MessageCard from './components/MessageCard'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import styles from './style'
import React from 'react'
import TabSwitcher from '@components/TabSwitcher'
import ItemFooter from '@components/ItemFooter'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { useMessageScreenPresenter } from './MessageScreen.presenter'
import { useAlerts } from '@hooks/useAlerts'
import Config from 'react-native-config'
import { formatTime } from '@utils/format'
import EmptyImg from '@assets/png/empty.png'
import EmptyBox from '@assets/png/nomsg.png'
import i18next, { t } from 'i18next'
import { formatDate } from '@utils/general'

const MessageScreen: React.FC<{ navigation: NavigationProp<ParamListBase> }> = ({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) => {
  const { rooms, activeTab, setActiveTab, loadMore, refetch, items, loading } =
    useMessageScreenPresenter()
  const { alertRefetch } = useAlerts()

  if (loading)
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size={'large'} color={colors.primary} />
      </View>
    )

  return (
    <View style={styles.mainContainer}>
      {/* <TabSwitcher items={items} activeTab={activeTab} setActiveTab={setActiveTab} /> */}
      <View style={styles.messageContainer}>
        {rooms && (
          <FlatList
            data={rooms}
            keyExtractor={(item) => item.id}
            horizontal={false}
            showsVerticalScrollIndicator={false}
            style={{ width: '100%' }}
            contentContainerStyle={rooms?.length === 0 && { flex: 1 }}
            renderItem={({ item }) => (
              <Animated.View
                entering={FadeInDown.delay(250).duration(600).springify().damping(12)}
              >
                <MessageCard
                  lastMessage={item?.lastMessage}
                  label={`${item?.users?.[0]?.lastName?.[0]}${item?.users?.[0]?.firstName?.[0]}`.toUpperCase()}
                  title={item?.users?.[0]?.firstName + ' ' + item?.users?.[0]?.lastName}
                  message={item?.lastMessage?.text ?? t('messages.empty_box')}
                  time={
                    item?.lastMessage?.createdAt
                      ? formatDate(item?.lastMessage?.createdAt, i18next.language, 'HH:mm')
                      : formatDate(item?.createdAt, i18next.language, 'HH:mm')
                  }
                  notification={item?.lastMessage?.notViewedBySellerCount > 0}
                  onPress={() => {
                    if (item?.lastMessage?.notViewedBySellerCount > 0) alertRefetch()
                    navigation.navigate('Discussion', {
                      fullName:
                        `${item?.users?.[0]?.lastName?.[0]}${item?.users?.[0]?.firstName?.[0]}`.toUpperCase(),
                      title: item?.users?.[0]?.firstName + ' ' + item?.users?.[0]?.lastName,
                      logo: item?.store?.profilePath
                        ? {
                            uri: `${Config.BASE_URL}/${item?.store?.profilePath}`,
                          }
                        : EmptyImg,
                      room: item,
                      seller: true,
                    })
                  }}
                />
              </Animated.View>
            )}
            refreshControl={
              <RefreshControl
                colors={[colors.mainColor]}
                tintColor={colors.mainColor}
                refreshing={loading}
                onRefresh={refetch}
              />
            }
            onEndReached={loadMore}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            ListHeaderComponent={() => <View style={{ height: 2 }} />}
            ListFooterComponent={() => ItemFooter({ isFetching: loading, isLoading: loading })}
            ListEmptyComponent={() => (
              <View style={styles.emptyMessagesContainer}>
                <Image source={EmptyBox} />
                <Body.B16
                  text={t('messages.empty_box')}
                  color={colors.goodBlack}
                  textAlign="center"
                  fontWeight={'Bold'}
                />
                <Body.B14 color={colors.disabled} text={t('messages.no_messages')} />
              </View>
            )}
          />
        )}
      </View>
    </View>
  )
}

export default MessageScreen
