import React, { useEffect } from 'react'
import { ScrollView, View } from 'react-native'
import styles from './style'
import { t } from 'i18next'
import { NavigationProps } from '@Types/global.types'
import ParticularForm from '@components/ParticularForm/ParticularForm'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
interface ScreenProps {
  navigation: NavigationProps
}
const ParticularRegisterScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const opacity = useSharedValue(0)
  useEffect(() => {
    opacity.value = withDelay(500, withTiming(1, { duration: 1000 }))
  })
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    }
  })
  return (
    <ScrollView
      contentContainerStyle={styles.EnterpriseRegistrationScreen}
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.progressBarContainer}>
        <Animated.Text style={[styles.title, animatedStyle]}>
          {t('common.Informations_professionnels')}
        </Animated.Text>
      </View>
      <ParticularForm navigation={navigation} modeEdit={false} />
    </ScrollView>
  )
}

export default ParticularRegisterScreen
