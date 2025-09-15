import { Text, TextStyle, ViewStyle } from 'react-native'
import styles from './style/index'

interface TipFooterProps {
  tipText: string
  action: {
    text: string
    onPress: () => void
  }
  viewStyle?: ViewStyle
  tipTextStyleOverride?: TextStyle
}
export default function TipFooter({
  tipText,
  action,
  viewStyle,
  tipTextStyleOverride,
}: Readonly<TipFooterProps>) {
  return (
    <Text style={[styles.tipText, viewStyle]}>
      {tipText + ' '}
      <Text style={[styles.actionText, tipTextStyleOverride ?? {}]} onPress={action.onPress}>
        {action.text}
      </Text>
    </Text>
  )
}
