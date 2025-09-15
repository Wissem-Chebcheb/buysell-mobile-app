import createCardStyles from './style/index'
import { View } from 'react-native'
import colors from '@config/colors'
import { Card } from 'react-native-paper'
import { Archive } from 'lucide-react-native'
import AppText from '@components/basic/app_text'
import RatingBadge from '@components/RatingBadge'
import FavoriteBadge from '@components/FavoriteBadge'
import { PrimaryCardProps } from '@Types/global.types'

const PrimaryCard = ({ logo, title, description, number, rating, totalRatings, onPress, type }: PrimaryCardProps) => {
  const styles = createCardStyles(type)
  return (
    <Card onPress={onPress} style={styles.primaryCard} mode="outlined" theme={{ roundness: 6, isV3: false }}>
      <View style={styles.coverContainer}>
        <FavoriteBadge isLeft={false} />
        <Card.Cover theme={{ roundness: 6, isV3: false }} source={logo} style={styles.cardImg} resizeMode="cover" />
        <RatingBadge rating={rating} totalRatings={totalRatings} />
      </View>

      <Card.Content style={styles.primaryCardContent}>
        <AppText style={styles.primaryCardTitle} text={title} />
        <AppText style={styles.primaryCardDescription} text={description} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Archive size={20} fill={colors.purpleColor} color={colors.white} />
          <AppText style={styles.primaryCardDescription} text={number + ' Produits'} />
        </View>
      </Card.Content>
    </Card>
  )
}

export default PrimaryCard
