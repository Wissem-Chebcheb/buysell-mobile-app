import { View, Text, Image, TouchableOpacity } from 'react-native'
import colors from '@config/colors'
import { BadgeCheck, Heart, Trash2 } from 'lucide-react-native'
import { useEffect, useState } from 'react'
import { CartItemProps } from '@Types/global.types'
import styles from './style'
import QuantityContainer from '@components/QuantityContainer'
import PromoBadge from '@components/PromoBadge'
import Body from '@components/Text/Body'
import { calculReductionPart, formatPrice } from '@utils/format'
import { Checkbox } from 'react-native-paper'
import { useFavoriteProductMutation } from '@services/redux/features/product/productApi'

const CartItem = ({
  id,
  title,
  price,
  discount,
  image,
  storeName,
  storeId,
  amount: quantity,
  deliveryPrice,
  updateAmountToOfferMutation,
  t,
  isFavorite: favoritedByUser,
  navigation,
  checkedItem,
  setSellerChecked,
  removeBottomSheetRef,
  setProductData,
  setSelectedOffers,
  deliveries,
  deliveryMode,
  isStoreVerified,
}: CartItemProps) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(favoritedByUser ?? false)
  const [amount, setAmount] = useState<number>(quantity ?? 1)
  const [checked, setChecked] = useState(checkedItem)
  const selectedDelivery = deliveries.find((delivery) => delivery.offerId === id)

  const handlePress = () => {
    setIsFavorite((prev) => !prev)
    favoriteProductMutation({ id })
  }

  useEffect(() => {
    if (quantity) setAmount(quantity)
  }, [quantity])

  useEffect(() => {
    if (quantity !== amount)
      setSelectedOffers((prevOffers) =>
        prevOffers.map((offer) => {
          if (offer.offerId === id) {
            return { ...offer, amount: amount }
          } else return offer
        })
      )
  }, [amount])

  useEffect(() => {
    setChecked(checkedItem)
  }, [checkedItem])

  const [favoriteProductMutation] = useFavoriteProductMutation()

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <View style={styles.content}>
          <View>
            <Image source={image} style={styles.img} />
          </View>
          <View style={styles.contentContainer}>
            <TouchableOpacity
              style={styles.titleContainer}
              onPress={() =>
                navigation.navigate('ProductDetail', {
                  productId: id,
                })
              }
            >
              <Text style={styles.titleText} numberOfLines={1}>
                {title}
              </Text>
              {+discount > 0 && (
                <PromoBadge
                  percentage={calculReductionPart(+price, +discount)}
                  isLeft
                  style={{ position: 'relative', top: 0, left: 0 }}
                />
              )}
            </TouchableOpacity>
            <View style={styles.priceContainer}>
              <Body.B12
                text={`${price ? formatPrice(+price) : 0} ${t('common.DA')}`}
                color={colors.goodBlack}
                style={+discount > 0 ? { textDecorationLine: 'line-through' } : {}}
              />
              {+discount > 0 && (
                <Body.B12
                  text={`${formatPrice(+discount)} ${t('common.DA')}`}
                  color={colors.goodBlack}
                  fontWeight={'SemiBold'}
                />
              )}
            </View>
            <TouchableOpacity
              style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}
              onPress={() =>
                navigation?.navigate('StoreDetail', {
                  id: storeId,
                  type: 'store',
                })
              }
            >
              <Text style={styles.descriptionText}>{storeName}</Text>
              {isStoreVerified && (
                <BadgeCheck color={colors.white} fill={colors.goodGreen} size={18} />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <Checkbox.Android
            color={colors.primary}
            status={checked ? 'checked' : 'unchecked'}
            onPress={() => {
              setChecked(!checked)
              if (!checked) {
                setSelectedOffers((prevOffers) => [
                  ...prevOffers,
                  {
                    offerId: id,
                    price,
                    amount,
                    deliveryMode,
                    deliveryCompanyId: deliveryPrice?.deliveryCompanyId,
                    deliveryType: selectedDelivery?.deliveryType,
                    deliveryPrice:
                      selectedDelivery?.deliveryType === 1
                        ? selectedDelivery?.stopdesk
                        : selectedDelivery?.home ?? 0,
                  },
                ])
              } else {
                setSelectedOffers((prev) => prev.filter((offer) => id !== offer.offerId))
                setSellerChecked(false)
              }
            }}
          />
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={{ flexDirection: 'row', columnGap: 5 }}>
          <TouchableOpacity style={styles.actionButton} onPress={handlePress}>
            <Heart
              size={18}
              fill={isFavorite ? colors.notificationColor : 'none'}
              color={isFavorite ? 'none' : colors.drak}
              strokeWidth={1}
            />
            {/* <Text style={styles.buttonText}>
            {isFavorite ? t('cart.remove_fav') : t('cart.fav')}
          </Text> */}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={async () => {
              removeBottomSheetRef?.current?.snapToIndex(0)
              setProductData({ id: id, title: title, checked: checked })
            }}
          >
            <Trash2 size={18} color={colors.drak} />

            {/* <Text style={styles.buttonText}>{t('cart.remove')}</Text> */}
          </TouchableOpacity>
        </View>
        <QuantityContainer
          amount={amount}
          setAmount={setAmount}
          id={id}
          updateAmountToOfferMutation={updateAmountToOfferMutation}
        />
      </View>
    </View>
  )
}

export default CartItem
