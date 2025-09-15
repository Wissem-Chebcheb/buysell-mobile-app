import React, { useEffect } from 'react'
import { ScrollView, View } from 'react-native'
import styles from './style'
import AppText from '@components/basic/app_text'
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
      <Animated.View style={[styles.progressBarContainer, animatedStyle]}>
        <AppText style={styles.title} text={t('common.Informations_professionnels')} />
      </Animated.View>
      <ParticularForm navigation={navigation} modeEdit={true} />
    </ScrollView>
  )
}

export default ParticularRegisterScreen
