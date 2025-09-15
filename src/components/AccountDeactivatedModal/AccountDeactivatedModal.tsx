import React from 'react'
import { View, ScrollView } from 'react-native'
import { Modal, Text, Button, Portal } from 'react-native-paper'
import { AlertTriangle, Mail, Home } from 'lucide-react-native'
import colors from '@config/colors'
import { closeOverlay } from '@services/redux/features/overlay/overlaySlice'
import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import { NavigationContainerRefWithCurrent } from '@react-navigation/native'
import { t } from 'i18next'
import createDefaultStylesModal from '@components/Modal/style'

export default function AccountDeactivatedModal({
  navigationRef,
}: {
  navigationRef: NavigationContainerRefWithCurrent<ReactNavigation.RootParamList>
}) {
  const visible = useAppSelector((state) => state.overlay.visible)
  const dispatch = useAppDispatch()
  const handleSubmit = () => {
    dispatch(closeOverlay())
    navigationRef.navigate('Contact')
  }
  const redirectToHome = () => {
    dispatch(closeOverlay())
    navigationRef.navigate('Home')
  }
  const styles = createDefaultStylesModal()
  return (
    <Portal>
      <Modal visible={visible} contentContainerStyle={styles.modal} dismissable={false}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.iconContainer}>
            <AlertTriangle color={colors.cold_red} size={40} />
          </View>
          <Text variant="titleLarge" style={styles.title}>
            {t('accountDeactivated.title')}
          </Text>
          <Text style={styles.description}>{t('accountDeactivated.message')}</Text>
          <View style={{ gap: 15 }}>
            <Button
              style={{ backgroundColor: colors.mainColor }}
              mode="contained"
              textColor="#fff"
              onPress={handleSubmit}
              icon={({ color, size }) => <Mail color={color} size={size} />}
            >
              {t('accountDeactivated.cta')}
            </Button>
            <Button
              style={{
                backgroundColor: colors.white,
                borderWidth: 1,
                borderColor: colors.mainColor,
              }}
              mode="contained"
              textColor={colors.mainColor}
              onPress={redirectToHome}
              icon={({ color, size }) => <Home color={color} size={size} />}
            >
              {t('accountDeactivated.home')}
            </Button>
          </View>

          <Text style={styles.footer}>{t('accountDeactivated.footer')}</Text>
        </ScrollView>
      </Modal>
    </Portal>
  )
}
