import styles from './style/index'
import { Card } from 'react-native-paper'
import { ReactNode } from 'react'
import Body from '@components/Text/Body'

interface CardOptionProps {
  Logo: ReactNode
  title: string
  description: string
  onPress?: () => void
}
export default function CardOption({
  Logo,
  title,
  description,
  onPress,
}: Readonly<CardOptionProps>) {
  return (
    <Card onPress={onPress} style={styles.CardOption}>
      <Card.Content style={styles.CardOptionContent}>
        {Logo}
        <Body.B24 fontWeight={'SemiBold'} text={title} />
        <Body.B14
          textAlign={'center'}
          fontWeight={'Medium'}
          style={styles.CardDescription}
          text={description}
        />
      </Card.Content>
    </Card>
  )
}
