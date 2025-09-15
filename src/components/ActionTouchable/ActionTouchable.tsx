import { TouchableOpacity } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'

const ActionTouchable = ({
  title,
  icon,
  onPress,
}: {
  title: string
  icon: React.ReactNode
  onPress?: () => void
}) => {
  return (
    <TouchableOpacity
      style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}
      onPress={onPress}
    >
      <Body.B14 text={title} color={colors.purpleColor} fontWeight={'Bold'} />
      {icon}
    </TouchableOpacity>
  )
}

export default ActionTouchable
