import { View, Text, TouchableOpacity } from 'react-native'
import { NotificationCardProps } from '@Types/global.types'
import { Sparkles, Check } from 'lucide-react-native'
import AccepterCmd from '@toSvg/command-accepted.svg'
import RejectCmd from '@toSvg/command-rejected.svg'
import ExpedieColis from '@toSvg/command-send.svg'
import TraiterCmd from '@toSvg/command-created.svg'
import RetourCmd from '@toSvg/command-canceled.svg'
import colors from '@config/colors'
import styles from './style'
import { dir } from 'i18next'

const NotificationCard: React.FC<NotificationCardProps> = ({
  title,
  message,
  time,
  notification = false,
  onPress,
  type,
}: NotificationCardProps) => {
  const direction = dir()

  const icon = (() => {
    switch (type) {
      case 'order-accepted':
        return <AccepterCmd />
      case 'order-send':
        return <ExpedieColis />
      case 'order-created':
        return <TraiterCmd />
      case 'order-completed':
        return <Check size={16} color={colors.white} />
      case 'order-cancelled':
        return <RetourCmd />
      case 'order-rejected':
        return <RejectCmd />
      default:
        return <Sparkles size={16} color={colors.white} />
    }
  })()
  const getStyleIcon = () => {
    switch (type) {
      case 'order-accepted':
      case 'order-send':
      case 'order-created':
      case 'order-cancelled':
      case 'seller-rejected"':
      case 'order-rejected':
        return styles.notifContainer
      case 'order-completed':
        return styles.cmdContainer
      default:
        return styles.srvContainer
    }
  }
  return (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        direction === 'rtl' && { flexDirection: 'row-reverse' },
      ]}
      onPress={onPress}
    >
      <View style={getStyleIcon()}>{icon}</View>
      <View style={styles.notificationContent}>
        <Text style={[styles.titleText, direction === 'rtl' && styles.textRight]}>
          {title}
        </Text>
        <Text
          style={[
            notification ? styles.messageText : styles.messageTextSeen,
            direction === 'rtl' && styles.textRight,
          ]}
        >
          {message}
        </Text>
      </View>
      <View
        style={[
          styles.notificationContainer,
          direction === 'rtl' && { flexDirection: 'row-reverse' },
        ]}
      >
        {notification && <View style={styles.notificationDot} />}
        <Text style={styles.timeText}>{time}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default NotificationCard
