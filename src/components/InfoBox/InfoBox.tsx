import Body from '@components/Text/Body'
import { Star } from 'lucide-react-native'
import styles from './style'
import colors from '@config/colors'
import { View } from 'react-native'
import { InfoBoxProps } from '@Types/global.types'

const InfoBox = ({ title, value, disabled, rating }: InfoBoxProps) => {
  return (
    <View style={styles.infoBox}>
      <Body.B12 text={title} fontWeight={'Bold'} color={colors.goodBlack} />
      <View style={styles.ratingTextContainer}>
        <Body.B24
          text={disabled ? '--' : value}
          color={colors.goodBlack}
          fontWeight={'Bold'}
        />
        {rating && <Star size={24} fill={colors.mainColor} color={colors.mainColor} />}
      </View>
    </View>
  )
}

export default InfoBox
