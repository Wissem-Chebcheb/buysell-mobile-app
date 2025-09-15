import colors from '@config/colors'
import { Pencil, Share2 } from 'lucide-react-native'
import { Pressable, View } from 'react-native'
import styles from './style'

const BadgesContainer = ({ handleEditStore }: { handleEditStore: () => void }) => {
  return (
    <View style={styles.badgesContainer}>
      <Pressable style={styles.badge} onPress={handleEditStore}>
        <Pencil size={24} color={colors.disabled} />
      </Pressable>
      {/* <Pressable style={styles.badge}>
        <Share2 size={24} color={colors.disabled} />
      </Pressable> */}
    </View>
  )
}

export default BadgesContainer
