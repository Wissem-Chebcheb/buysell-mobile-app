import { View } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'

interface SymbolIconProps {
  text: string
}
export default function SymbolIcon({ text }: Readonly<SymbolIconProps>) {
  return (
    <View style={styles.SymbolIcon}>
      <AppText style={styles.textStyle} text={text} />
    </View>
  )
}
