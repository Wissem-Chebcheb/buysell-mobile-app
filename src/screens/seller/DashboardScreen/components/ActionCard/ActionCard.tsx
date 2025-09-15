import Body from '@components/Text/Body'
import colors from '@config/colors'
import { FileBox, FileText, SquareArrowOutUpRight, SquareCheckBig } from 'lucide-react-native'
import { FC } from 'react'
import { TouchableOpacity, View } from 'react-native'
import styles from '../../style'
import { ActionCardProps } from '@Types/global.types'
import { t } from 'i18next'
const ActionCard: FC<ActionCardProps> = ({
  offerTitle,
  time,
  type,
  orderId,
  navigation,
}) => {
  const actionText = (() => {
    switch (type) {
      case 'send':
        return t('task.send')
      case 'devis':
        return t('task.quote')
      case 'accept':
        return t('task.accept')
      default:
        return t('task.deliver')
    }
  })()

  const actionIcon = (() => {
    switch (type) {
      case 'send':
        return <SquareArrowOutUpRight size={24} color={colors.purpleColor} />
      case 'devis':
        return <FileText size={24} color={colors.drak} />
      case 'accept':
        return <SquareCheckBig size={24} color={colors.primary} />
      default:
        return <FileBox size={24} color={'#FF8900'} />
    }
  })()
  return (
    <TouchableOpacity
      style={styles.actionCardContainer}
      onPress={() => navigation.navigate('OrderSellerDetail', { orderId: orderId })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15 }}>
        {actionIcon}
        <View>
          <Body.B14 text={actionText} color={colors.goodBlack} />
          <Body.B12 text={offerTitle} color={colors.disabled} />
        </View>
      </View>
      <Body.B10 text={time} />
    </TouchableOpacity>
  )
}

export default ActionCard
