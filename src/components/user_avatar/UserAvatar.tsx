import { View } from 'react-native'
import styles from './style/index'
import { Avatar } from 'react-native-paper'
import AppText from '@components/basic/app_text'

interface UserAvatarProps {
  fistName: string
  lastName: string
}
export default function UserAvatar({ fistName, lastName }: Readonly<UserAvatarProps>) {
  return (
    <View style={styles.UserAvatar}>
      <Avatar.Text size={150} style={styles.avatarLogo} label={fistName[0] + lastName[0]} />
      <AppText style={styles.userName} text={fistName + ' ' + lastName} />
    </View>
  )
}
