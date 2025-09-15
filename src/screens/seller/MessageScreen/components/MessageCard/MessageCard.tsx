import { View, Text, TouchableOpacity } from 'react-native'
import { MessageCardProps } from '@Types/global.types'
import styles from '../style'
import { Avatar } from 'react-native-paper'
import colors from '@config/colors'
import Body from '@components/Text/Body'

const MessageCard: React.FC<MessageCardProps> = ({
  title,
  message,
  time,
  notification = false,
  onPress,
  label,
  lastMessage,
}: MessageCardProps) => {
  return (
    <TouchableOpacity style={styles.messageCard} onPress={onPress}>
      <Avatar.Text size={45} label={label + ''} />

      <View style={styles.messageContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={notification ? styles.messageText : styles.messageTextSeen}>
          {message}
        </Text>
      </View>
      <View>
        <Text style={styles.timeText}>{time}</Text>
        {lastMessage?.notViewedBySellerCount > 0 && (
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
              text={lastMessage ? lastMessage?.notViewedBySellerCount : ''}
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
