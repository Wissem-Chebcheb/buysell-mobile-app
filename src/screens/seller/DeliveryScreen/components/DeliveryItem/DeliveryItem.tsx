import { ReactNode } from 'react'
import { TextStyle, TouchableOpacity, View } from 'react-native'
import { ChevronRight, Truck } from 'lucide-react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import styles from '../style'
import { t } from 'i18next'
import { formatDateToString } from '@utils/format'

const DeliveryItem = ({
  name,
  icon,
  onPress,
  isActive = false,
  date,
  style,
}: {
  name: string
  onPress: () => void
  isActive?: boolean
  date?: string
  icon?: ReactNode
  style?: TextStyle | TextStyle[]
}) => {
  return (
    <>
      <TouchableOpacity
        style={[styles.itemContainer, isActive && { borderColor: colors.primary }, style]}
        onPress={onPress}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {icon ?? <Truck size={24} strokeWidth={1} color={colors.disabled} />}
          <Body.B12
            text={name}
            fontWeight="Bold"
            color={isActive ? colors.black : colors.disabled}
          />
        </View>

        <ChevronRight color={colors.disabled} />
      </TouchableOpacity>
      {!isActive && date && (
        <Body.B10
          style={{ marginTop: 3 }}
          text={`${t('delivery.company_disabled_on')} ${formatDateToString(date)}`}
          color={isActive ? colors.black : colors.disabled}
        />
      )}
    </>
  )
}

export default DeliveryItem
