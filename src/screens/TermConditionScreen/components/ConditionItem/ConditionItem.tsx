import { View, Text } from 'react-native'
import styles from '../../style/index'
import { ConditionItemProps } from '@Types/global.types'

const ConditionItem = ({ title, text }: ConditionItemProps) => {
  return (
    <View style={styles.conditionItemContainer}>
      <Text style={styles.titleText}>{title}</Text>
      {text.map((value: string, index: number) => (
        <Text key={index} style={styles.itemText}>
          {value}
        </Text>
      ))}
    </View>
  )
}

export default ConditionItem
