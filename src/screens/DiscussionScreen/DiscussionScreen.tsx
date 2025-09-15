/* eslint-disable @typescript-eslint/no-explicit-any */
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { ArrowLeft, SendHorizontal } from 'lucide-react-native'
import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { SocketRoom } from '@Types/chat.types'
import styles from './style'
import { useDiscussionScreenPresenter } from './DiscussionScreen.presenter'
import { formatDateTime } from '@utils/format'
import { Controller } from 'react-hook-form'
import { Avatar } from 'react-native-paper'
import ItemFooter from '@components/ItemFooter'
import { t } from 'i18next'
import { exit } from '@utils/general'

const DiscussionScreen: React.FC<{
  navigation: NavigationProp<ParamListBase>
  route: {
    params: {
      title: string
      logo: ImageSourcePropType | undefined
      room: SocketRoom
      storeId: string
      fullName: string
      seller: boolean
    }
  }
}> = ({ route, navigation }) => {
  const { title, logo, room, fullName, storeId, seller } = route.params
  const { messages, uid, control, loading, onSubmit, loadMore, handleSubmit, inputRef } =
    useDiscussionScreenPresenter({
      currentRoom: room,
      seller,
    })
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      // keyboardVerticalOffset={Platform.OS === 'ios' ? 70 : 0}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => exit(navigation)} style={{ paddingHorizontal: 10 }}>
          <ArrowLeft size={24} color={colors.drak} />
        </TouchableOpacity>
        {!fullName ? (
          <View style={styles.imgContainer}>
            <Image source={logo} style={styles.imgLogo} />
          </View>
        ) : (
          <Avatar.Text size={30} label={fullName + ''} labelStyle={{ fontSize: 13 }} />
        )}

        <TouchableOpacity
          onPress={() =>
            storeId &&
            navigation?.navigate('StoreDetail', {
              id: storeId,
              type: 'store',
            })
          }
        >
          <Text style={styles.headerText}>{title}</Text>
        </TouchableOpacity>
        <View />
      </View>
      {/* Message display area */}
      <View style={styles.discussionContainer}>
        {messages && (
          <FlatList
            inverted
            data={messages}
            keyExtractor={(item) => item.id}
            horizontal={false}
            showsVerticalScrollIndicator={false}
            style={{ width: '100%' }}
            contentContainerStyle={messages?.length === 0 && { flex: 1 }}
            renderItem={({ item }) => (
              <View
                style={
                  item.userId === uid ? styles.msgContentSender : styles.msgContentRecipient
                }
              >
                <View
                  style={
                    item?.userId === uid
                      ? styles.messageContainer
                      : styles.RecipientmessageContainer
                  }
                >
                  <Text style={styles.msgText}>{item?.text}</Text>
                </View>
                <Text style={styles.msgTimeText}>{formatDateTime(item?.createdAt)}</Text>
              </View>
            )}
            onEndReached={loadMore}
            // onStartReached={loadMore}
            ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
            ListFooterComponent={() => ItemFooter({ isFetching: loading, isLoading: loading })}
          />
        )}
      </View>
      {/* Message input field */}
      <View style={styles.inputContainer}>
        <Controller
          control={control}
          render={({ field: { onChange, value } }) => (
            <AppTextInput
              inputRef={inputRef}
              // RightIcon={
              //   <View style={styles.iconsContainer}>
              //     <Img size={20} color={colors.primary} />
              //     <SmilePlus size={20} color={colors.primary} />
              //   </View>
              // }
              containerStyle={styles.searchInputContainer}
              inputStyle={styles.searchInput}
              inputProps={{
                placeholder: t('common.message'),
                placeholderTextColor: colors.disabled,
              }}
              onChangeText={(value) => onChange(value)}
              value={value}
              onSubmitEditing={() => {}}
            />
          )}
          name="message"
          rules={{ required: true }}
        />
        <TouchableOpacity onPress={handleSubmit(onSubmit)}>
          <Text style={styles.sendButton}>
            <SendHorizontal size={24} color={colors.primary} />
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

export default DiscussionScreen
