import Body from '@components/Text/Body'
import colors from '@config/colors'
import { ReactNode } from 'react'
import { ActivityIndicator, TouchableOpacity, View } from 'react-native'
import styles from './style'

const ConnectButton = ({
  icon,
  title,
  loading,
  onPress,
}: {
  icon: ReactNode
  title: string
  loading: boolean
  onPress: () => void
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
      <View style={styles.iconContainer}>{icon}</View>
      <View style={styles.textContainer}>
        {!loading ? (
          <Body.B16 text={title} />
        ) : (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={colors.drak} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  )
}

export default ConnectButton
