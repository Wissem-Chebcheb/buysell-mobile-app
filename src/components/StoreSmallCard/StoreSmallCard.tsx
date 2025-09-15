import createCardStyles from './style/index'
import { View, Image, Text, TouchableOpacity } from 'react-native'
import RatingBadge from '@components/RatingBadge'
import { PrimaryCardProps } from '@Types/global.types'
import colors from '@config/colors'

const StoreSmallCard = ({ logo, number, rating, totalRatings, onPress }: PrimaryCardProps) => {
  const styles = createCardStyles()
  return (
    <TouchableOpacity onPress={onPress} style={styles.storeCard}>
      <View style={{ width: '100%', height: 100 }}>
        <View
          style={{
            borderRadius: 20,
            backgroundColor: colors.purpleColor,
            paddingVertical: 3,
            paddingHorizontal: 12,
            position: 'absolute',
            top: 3,
            left: 4,
            zIndex: 1000,
          }}
        >
          <Text style={{ fontSize: 12, fontFamily: 'Inter-SemiBold', color: colors.white }}>
            {number}
          </Text>
        </View>

        <Image source={logo} style={styles.cardImg} resizeMode="cover" />
        <RatingBadge rating={rating} totalRatings={totalRatings} isTop={true} />
      </View>
    </TouchableOpacity>
  )
}

export default StoreSmallCard
