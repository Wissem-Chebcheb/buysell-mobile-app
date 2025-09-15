import React from 'react'
import { View, Text } from 'react-native'
import { createCardStyles } from './style'
import { PromoProps } from '@Types/global.types'

const Promo: React.FC<PromoProps> = ({ percentage, isLeft, style }) => {
  const styles = createCardStyles(isLeft)
  return (
    <View style={[styles.promoContainer, style]}>
      <Text style={styles.textStyle}>{percentage}%</Text>
    </View>
  )
}

export default Promo
