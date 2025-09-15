import { TouchableOpacity, View, Text } from 'react-native'
import { ChevronRight, ChevronLeft } from 'lucide-react-native'
import colors from '@config/colors'
import itemStyles from './style'
import { PressableItemProps } from '@Types/global.types'
import i18next, { t } from 'i18next'
const PressableItem: React.FC<PressableItemProps> = ({
  icon,
  text,
  onPress,
  disabled = false,
}: PressableItemProps) => {
  const lang = i18next.language
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight
  const styles = itemStyles(lang, disabled)
  return (
    <TouchableOpacity style={styles.profileItem} onPress={onPress} disabled={disabled}>
      <View style={styles.itemContent}>
        <View style={styles.itemLeft}>
          {lang !== 'ar' && icon}
          <Text style={text == t('profile.logout') ? styles.itemTextRed : styles.itemText}>
            {text}
          </Text>
          {lang === 'ar' && icon}
        </View>
        <Chevron size={24} color={disabled ? colors.tagBorders : colors.disabled} />
      </View>
    </TouchableOpacity>
  )
}

export default PressableItem
