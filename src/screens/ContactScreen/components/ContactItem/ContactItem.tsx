import Body from '@components/Text/Body'
import colors from '@config/colors'
import { ChevronRight } from 'lucide-react-native'
import { TouchableOpacity, View } from 'react-native'
import styles from '../../style'
import { ReactNode } from 'react'

const ContactItem = ({ value, icon, onPress }: { value: string; icon: ReactNode; onPress: () => void }) => {
  return (
    <TouchableOpacity style={styles.itemContainer} onPress={onPress}>
      <View style={styles.textIcon}>
        {icon}
        <Body.B16 text={value} />
      </View>

      <ChevronRight color={colors.disabled} />
    </TouchableOpacity>
  )
}

export default ContactItem
