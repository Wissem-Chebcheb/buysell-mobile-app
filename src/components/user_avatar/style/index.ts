import { StyleSheet } from 'react-native'
import Colors from '@colors'

export default StyleSheet.create({
  UserAvatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  avatarLogo: {
    backgroundColor: Colors.mainColor,
  },
  userName: {
    fontSize: 25,
    fontWeight: 'bold',
  },
})
