import { View } from 'react-native'
import { Plus, Truck } from 'lucide-react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { t } from 'i18next'
import AppButton from '@components/basic/buttons/app_button'

const EmptyCompany = ({ onAction }: { onAction: () => void }) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <Truck size={72} strokeWidth={1} color={colors.disabled} />
      <Body.B14
        color={colors.disabled}
        textAlign="center"
        text={t('delivery.add_delivery_companies')}
      />
      <AppButton
        onPress={onAction}
        icon={<Plus size={24} color={colors.primary} fontWeight={700} />}
        text={t('delivery.add')}
        style={{ borderWidth: 1, borderColor: colors.primary, width: '90%' }}
        textStyle={{ color: colors.primary }}
      />
    </View>
  )
}

export default EmptyCompany
