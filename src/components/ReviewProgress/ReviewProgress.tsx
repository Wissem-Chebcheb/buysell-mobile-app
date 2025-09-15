import Body from '@components/Text/Body'
import colors from '@config/colors'
import { View } from 'react-native'
import { ProgressBar } from 'react-native-paper'

const ReviewProgress = ({
  rating,
  progress,
  total,
  color,
}: {
  rating: number
  progress: number
  total: number
  color: string
}) => {
  return (
    <View style={{ flexDirection: 'row', width: '100%', alignItems: 'center', gap: 5 }}>
      <Body.B12 text={rating} fontWeight={'SemiBold'} />
      <View style={{ flex: 1 }}>
        <ProgressBar
          animatedValue={progress}
          color={color}
          style={{ height: 4, borderRadius: 8 }}
        />
      </View>
      <Body.B12 text={`(${total})`} color={colors.disabled} />
    </View>
  )
}

export default ReviewProgress
