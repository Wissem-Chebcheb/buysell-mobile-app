import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { MessageSquareText, Bell } from 'lucide-react-native'
import { Badge } from 'react-native-paper'
import colors from '@config/colors'
import styles from './style'
import { NotificationIconProps } from '@Types/global.types'

const NotificationIcon: React.FC<NotificationIconProps> = ({
  icon,
  size = 20,
  count = 0,
  isLoadingAlerts = false,
  loggedin = false,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.containerIcon}>
        {/* Icon */}
        <View>
          {icon === 'message' ? (
            <MessageSquareText size={size} color={colors.drak} />
          ) : (
            <Bell size={size} color={colors.drak} />
          )}
        </View>
        {/* Notification dot */}
        <View
          style={
            loggedin && !isLoadingAlerts
              ? styles.notificationContainer
              : styles.notificationContainerEmpty
          }
        >
          {loggedin && !isLoadingAlerts && count > 0 && (
            <View style={styles.notificationBadge}>
              <Badge
                style={{ backgroundColor: colors.notificationColor, color: colors.white }}
              >
                {count > 99 ? 99 : count || 0}
              </Badge>
            </View>
          )}
          {isLoadingAlerts && loggedin && <View style={styles.notificationDot} />}
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default NotificationIcon
