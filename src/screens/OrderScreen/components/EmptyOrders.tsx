import Body from '@components/Text/Body'
import colors from '@config/colors'
import { StyleSheet, View, Image } from 'react-native'
import Box from '@assets/png/box.png'
import { t } from 'i18next'

const EmptyOrders = () => {
  return (
    <View style={styles.notFoundContainer}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <Body.B16
          text={t('empty.no_items_found')}
          color={colors.goodBlack}
          fontWeight="Bold"
        />
        <Body.B14 text={t('empty.no_orders_now')} color={colors.disabled} />
      </View>
      <Image source={Box} style={{ height: 200, aspectRatio: 1 }} />
    </View>
  )
}

export default EmptyOrders

const styles = StyleSheet.create({
  notFoundContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
})
