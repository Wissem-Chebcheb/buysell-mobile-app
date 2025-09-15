import { View, Image, Text, TouchableOpacity } from 'react-native'
import { MessageCardProps } from '@Types/global.types'
import styles from '../style'
import colors from '@config/colors'
import Body from '@components/Text/Body'

const MessageCard: React.FC<MessageCardProps> = ({
  logo,
  title,
  message,
  time,
  notification = false,
  onPress,
  lastMessage,
}: MessageCardProps) => {
  return (
    <TouchableOpacity style={styles.messageCard} onPress={onPress}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
        <View style={styles.logoContainer}>
          <Image source={logo} style={styles.logo} />
        </View>
        <View style={styles.messageContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {title}
          </Text>
          <Text
            style={notification ? styles.messageText : styles.messageTextSeen}
            numberOfLines={1}
          >
            {message}
          </Text>
        </View>
      </View>
      <View style={{ gap: 5 }}>
        <Text style={styles.timeText}>{time}</Text>
        {lastMessage?.notViewedByUserCount > 0 && (
          <View
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 20,
              backgroundColor: colors.gray,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Body.B12
              text={lastMessage ? lastMessage?.notViewedByUserCount : ''}
              color={colors.white}
            />
          </View>
        )}
      </View>
      {notification && (
        <View style={styles.notificationContainer}>
          <View style={styles.notificationDot} />
        </View>
      )}
    </TouchableOpacity>
  )
}

export default MessageCard
