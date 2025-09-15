import AppText from '@components/basic/app_text'
import PrimaryButton from '@components/basic/buttons/primary_button'
import colors from '@config/colors'
import NetInfo from '@react-native-community/netinfo'
import { setConnection } from '@services/redux/features/auth/authSlice'

import { t } from 'i18next'
import { WifiOff } from 'lucide-react-native'
import React from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { useDispatch } from 'react-redux'
const WifiIcon = () => (
  <View style={styles.iconcontent}>
    {Platform.OS === 'android' ? (
      <WifiOff color={colors.mainColor} size={48} />
    ) : (
      <MaterialCommunityIcons name="wifi-off" color={colors.mainColor} size={48} />
    )}
  </View>
)
const Offline = () => {
  const dispatch = useDispatch()
  const checkConnection = async () => {
    const state = await NetInfo.fetch() // Vérifie la connexion réseau actuelle
    dispatch(setConnection({ connected: state.isConnected ?? false }))
  }
  return (
    <View style={styles.cardContainer}>
      <WifiIcon />
      <AppText
        textAlign="center"
        text={t('network.title')}
        style={{ fontWeight: '700' }}
        fontSize={16}
      />
      <AppText
        textAlign="center"
        text={t('network.msg')}
        style={{ fontWeight: '400' }}
        fontSize={14}
      />
      <PrimaryButton
        onPress={checkConnection}
        textStyle={{ fontSize: 16 }}
        text={t('network.retry')}
      />
    </View>
  )
}

export default Offline

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 35,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 30,
    backgroundColor: colors.backgroundColor,
  },
  iconcontent: {
    padding: 20,
    borderRadius: 50,
    backgroundColor: colors.white,
  },
})
