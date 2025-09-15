import styles from './style/index'
import LottieView from 'lottie-react-native'
import SuccessFulAnimation from '@toSvg/successfulAnimation.json'
import { View } from 'react-native'
import ViewHeading from '@components/view_heading'
import Body from '@components/Text/Body'

interface SuccessfulContainerProps {
  successTitle?: string
  successMessage?: string
}
export default function SuccessfulContainer({
  successTitle,
  successMessage,
}: Readonly<SuccessfulContainerProps>) {
  return (
    <View style={styles.SuccessfulContainer}>
      <LottieView
        source={SuccessFulAnimation}
        style={styles.LottieViewContainer}
        autoPlay
        loop={false}
        speed={0.6}
      />
      <View style={styles.successTextsContainer}>
        {successTitle && <ViewHeading text={successTitle} />}
        {successMessage && <Body.B16 text={successMessage} textAlign={'center'} />}
      </View>
    </View>
  )
}
