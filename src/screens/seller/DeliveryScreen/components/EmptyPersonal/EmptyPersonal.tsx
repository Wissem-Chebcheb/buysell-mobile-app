import { View } from 'react-native'
import { NavigationProp } from '@react-navigation/native'
import { SellerStackParamList } from '@Types/global.types'
import { Package2, Plus } from 'lucide-react-native'
import AppButton from '@components/basic/buttons/app_button'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { t } from 'i18next'
import styles from '../style'

interface EmptyPersonalProps {
  onAction: () => void
}

const EmptyPersonal = ({ onAction }: EmptyPersonalProps) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <Package2 size={72} strokeWidth={1} color={colors.disabled} />
      <Body.B14
        color={colors.disabled}
        textAlign="center"
        text={t('delivery.manage_personal_deliveries')}
      />
      <AppButton
        icon={<Plus size={24} color={colors.primary} />}
        text={t('delivery.add')}
        textStyle={{ color: colors.primary }}
        style={styles.addButton}
        onPress={onAction}
      />
    </View>
  )
}

export default EmptyPersonal
