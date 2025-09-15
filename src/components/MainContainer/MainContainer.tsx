import styles from './style'
import { ScrollView } from 'react-native'
import { MainContainerProps } from '@Types/global.types'

const MainContainer = ({ children }: MainContainerProps) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={styles.MainContainer}
      >
      {children}
    </ScrollView>
  )
}

export default MainContainer
