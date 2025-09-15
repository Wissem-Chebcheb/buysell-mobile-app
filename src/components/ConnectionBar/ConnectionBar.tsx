import React, { useEffect } from 'react'
import NetInfo from '@react-native-community/netinfo'
import { Text } from 'react-native'
import { t } from 'i18next'
import { useDispatch } from 'react-redux'
import { setConnection } from '@services/redux/features/auth/authSlice'
import { useAppSelector } from '@services/redux/hooks'

const ConnectionBar = () => {
  const { connected } = useAppSelector((state) => state.auth)
  const dispatch = useDispatch()
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      dispatch(setConnection({ connected: state.isConnected }))
    })
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    !connected && (
      <Text style={{ color: 'red', textAlign: 'center' }}>{t('network.error')}</Text>
    )
  )
}

export default ConnectionBar
