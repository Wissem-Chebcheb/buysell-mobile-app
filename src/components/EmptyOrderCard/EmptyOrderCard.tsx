import React from 'react'
import { StyleSheet } from 'react-native'
import { View } from 'react-native'
import EmptyImage from '@assets/png/empty-cart.png'
import { Image } from 'react-native'
import Body from '@components/Text/Body'
import { t } from 'i18next'
const EmptyOrderCard = () => {
  return (
    <View style={styles.container}>
      <Image source={EmptyImage} />
      <Body.B16 text={t('order.notFound')} fontWeight={'SemiBold'} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
export default EmptyOrderCard
