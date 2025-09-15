/* eslint-disable @typescript-eslint/no-explicit-any */
import ReviewProgress from '@components/ReviewProgress'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { View } from 'react-native'
import { Rating } from 'react-native-ratings'
import { CommentStatsProps } from '@Types/global.types'
import styles from './style'
import { reviewColors } from '@screens/ProductDetailScreen/data'
import i18next from 'i18next'

const CommentStats = ({
  total_evaluations,
  total_comments,
  reviewData,
  averageRating,
}: CommentStatsProps) => {
  const getDescription = () => {
    const total = (total_evaluations ?? 0) + (total_comments ?? 0)
    if (total === 0) return ''
    if (i18next.language === 'ar') {
      return `بناءً على ${total_evaluations ?? 0} تقييمات و ${total_comments ?? 0} تعليقات`
    } else if (i18next.language === 'en') {
      return `Based on ${total_evaluations ?? 0} ratings and ${total_comments ?? 0} reviews`
    } else {
      return `Selon ${total_evaluations ?? 0} évaluations et ${total_comments ?? 0} commentaires`
    }
  }
  return (
    <View style={styles.commentListContainer}>
      <View style={styles.textEvaluation}>
        <Body.B24
          text={averageRating === 0 ? '--' : averageRating}
          color={colors.goodBlack}
          fontWeight={'Bold'}
        />
        <View style={styles.ratingContainer}>
          <Rating
            startingValue={averageRating}
            ratingCount={5}
            imageSize={18}
            ratingColor={colors.primary}
            type="custom"
            tintColor={colors.white}
            ratingBackgroundColor={colors.disabled}
            readonly={true}
          />
        </View>
        <Body.B14 text={getDescription()} color={colors.disabled} />
      </View>
      <View style={styles.progressEvaluation}>
        {reviewData &&
          Object.entries(reviewData).map(([key, value]) => (
            <ReviewProgress
              key={key}
              progress={
                typeof value === 'number' && total_evaluations > 0
                  ? value / total_evaluations
                  : 0
              }
              rating={parseInt(key)}
              total={typeof value === 'number' ? value : 0}
              color={reviewColors[parseInt(key) - 1]?.color}
            />
          ))}
      </View>
    </View>
  )
}

export default CommentStats
