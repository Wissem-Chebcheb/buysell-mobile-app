import Body from '@components/Text/Body'
import styles from './style/index'

interface ViewHeadingProps {
  text: string
}
export default function ViewHeading({ text }: Readonly<ViewHeadingProps>) {
  return <Body.B24 style={styles.title} text={text} />
}
