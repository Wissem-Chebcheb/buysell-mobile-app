import React from 'react'
import { View, Text } from 'react-native'
import { Star } from 'lucide-react-native'
import colors from '@config/colors'
import { cardStyles } from './style'
import { RatingProps } from '@Types/global.types'

const Rating: React.FC<RatingProps> = ({
  rating,
  totalRatings,
  isTop = false,
  isRight = false,
}) => {
  const styles = cardStyles(isTop, isRight)
  return (
    <View style={styles.ratingContainer}>
      <View style={styles.secondaryRatingContainer}>
        <Text style={styles.textStyle}>{rating}</Text>
        <Star size={10} color={colors.disabled} strokeWidth={1} fill={colors.primary} />
      </View>
      <Text style={styles.textStyleSecondary}>({totalRatings})</Text>
    </View>
  )
}

export default Rating
