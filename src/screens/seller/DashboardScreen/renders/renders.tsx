/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from '@components/ProductCard'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { View } from 'react-native'
import Config from 'react-native-config'
import styles from '../style'
import { calculReductionPart, formatPrice } from '@utils/format'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { DataTable } from 'react-native-paper'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { CustomerData } from '@Types/order.types'
import EmptyImg from '@assets/png/noproduct.png'


export const renderProducts = ({
  item,
  navigation,
  index,
}: {
  item: any
  navigation: NavigationProp<ParamListBase>
  index: number
}) => (
  <Animated.View
    key={index}
    entering={FadeInDown.delay(index * 100)
      .duration(600)
      .springify()
      .damping(12)}
    style={{ width: 185 }}
  >
    <ProductCard
      logo={item.picturePath ? { uri: `${Config.BASE_URL}/${item.picturePath}` } : EmptyImg}
      title={item.title}
      storeName={item.storeName}
      price={item.price}
      discount={item.discount}
      rating={item.rating}
      percentage={item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0}
      totalRatings={item.totalRatings}
      isSeller={true}
      vue={item.totalViews}
      type={2}
      onPress={() => navigation.navigate('ProductSellerDetail', { id: item.id })}
    />
  </Animated.View>
)

export const renderRow = (row: CustomerData, index: number) => {
  return (
    <DataTable.Row key={index} style={styles.row}>
      <DataTable.Cell>
        <View style={{ width: 100 }}>
          <Body.B14 text={row?.fullname} color={colors.goodBlack} />
          <Body.B12 text={row?.wilaya_name} color={colors.disabled} />
        </View>
      </DataTable.Cell>
      <DataTable.Cell>
        <View style={{ width: 30, flex: 1 }}>
          <Body.B14
            text={row?.numberOfPurchaseItem}
            color={colors.goodBlack}
            textAlign="center"
          />
        </View>
      </DataTable.Cell>
      <DataTable.Cell>
        <View style={styles.amountContainer}>
          <Body.B14 text={formatPrice(+row?.totalSpent)} color={colors.goodBlack} />
          <Body.B10 text={'DA'} color={colors.goodBlack} style={{ marginBottom: -4 }} />
        </View>
      </DataTable.Cell>
    </DataTable.Row>
  )
}
