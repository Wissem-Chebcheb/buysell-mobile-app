/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, Image, TouchableOpacity, ScrollView } from 'react-native'
import { Cart, CartLine } from '@Types/cart.types'
import CartItem from '../CartItem'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { useUpdateAmountToOfferMutation } from '@services/redux/features/shoppingCart/shoppingCartApi'
import Config from 'react-native-config'
import EmptyImg from '@assets/png/empty.png'
import { Dispatch, SetStateAction } from 'react'
import EmptyCart from '@assets/png/nocart.png'
import { Checkbox } from 'react-native-paper'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import DividerDot from '@components/DividerDot'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import { formatPrice } from '@utils/format'
import BottomSheet from '@gorhom/bottom-sheet'

const handleSellerCheckboxPress = (
  isSellerChecked: boolean,
  setCheckedSellers: any,
  checkedSellers: any,
  sellerId: string,
  products: CartLine[],
  delivery: {
    offerId: string
    deliveryType: number | null
    deliveryCompanyId: string | null
    home: string | null
    stopdesk: string | null
  }[],
  setSelectedOffers: Dispatch<
    SetStateAction<
      {
        offerId: string
        price: string
        amount: number
        deliveryCompanyId: string | null
        deliveryType: number | null
        deliveryPrice?: number
      }[]
    >
  >
) => {
  const isChecked = !(checkedSellers[sellerId] || isSellerChecked)
  setCheckedSellers((prevCheckedSellers: any) => ({
    ...prevCheckedSellers,
    [sellerId]: isChecked,
  }))

  const productIds = products.map((item) => item.offer?.id)
  if (isChecked) {
    setSelectedOffers((prevOffers) => {
      const existingOfferIds = new Set(prevOffers.map((offer) => offer.offerId))

      const newOffers = products.flatMap((item) => {
        const offerId = item.offer?.id
        if (!offerId || existingOfferIds.has(offerId)) return []

        const selectedDelivery = delivery.find((d) => d.offerId === offerId)

        return [
          {
            offerId,
            price: item.offer.price,
            amount: item.amount,
            deliveryCompanyId: item.offer.deliveryPrice?.deliveryCompanyId,
            deliveryType: selectedDelivery?.deliveryType,
            deliveryMode: item.offer.deliveryMode,
            deliveryPrice:
              selectedDelivery?.deliveryType === 1
                ? selectedDelivery?.stopdesk ?? 0
                : selectedDelivery?.home ?? 0,
          },
        ]
      })

      return [...prevOffers, ...newOffers]
    })
  } else {
    setSelectedOffers((prev) => prev.filter((offer) => !productIds.includes(offer.offerId)))
  }
}

const calculateTotalAmount = (products: CartLine[], offerIds: string[]) => {
  return products
    .filter((product) => offerIds.includes(product?.offer?.id))
    .reduce((total, product) => total + Number(product.offer.price) * product.amount, 0)
}

const renderDeliveryPrices = ({
  offerId,
  home,
  stopdesk,
  deliveryCompanyId,
  t,
}: {
  offerId: string
  home: string | null
  stopdesk: string | null
  deliveryCompanyId: string | null
  t: (key: string) => string
}) => {
  return [
    ...[
      stopdesk
        ? {
            id: 1,
            offerId,
            name: `🚚  ${t('delivery.pickup_point')} - ${+stopdesk} ${t('common.DA')}`,
            price: stopdesk,
            deliveryType: 1,
            deliveryCompanyId,
          }
        : undefined,
    ],
    ...[
      home
        ? {
            id: 2,
            offerId,
            name: `🚚  ${t('delivery.home_delivery')} - ${+home} ${t('common.DA')}`,
            price: home,
            deliveryType: 2,
            deliveryCompanyId,
          }
        : undefined,
    ],
  ]
}

const CartContainer = ({
  groupedProducts,
  updateAmountToOfferMutation,
  t,
  styles,
  selectedOffers,
  setSelectedOffers,
  navigation,
  removeBottomSheetRef,
  setProductData,
  offerIdsDelivrey,
  setCheckedSellers,
  checkedSellers,
  delivery,
  setDelivery,
  isLoading,
}: {
  groupedProducts: Cart[]
  updateAmountToOfferMutation: ReturnType<typeof useUpdateAmountToOfferMutation>[0]
  t: (key: string) => string
  styles: any
  selectedOffers: {
    offerId: string
    deliveryCompanyId: string | null
    deliveryType: number | null
    deliveryPrice?: number
  }[]
  setSelectedOffers: Dispatch<
    SetStateAction<
      {
        offerId: string
        price: string
        amount: number
        deliveryCompanyId: string | null
        deliveryType: number | null
        deliveryPrice?: number
      }[]
    >
  >
  isLoading: boolean
  navigation: NavigationProp<ParamListBase>
  removeBottomSheetRef: React.RefObject<BottomSheet>
  setProductData: Dispatch<
    SetStateAction<{ id: string; title: string; checked: boolean } | null>
  >
  setCheckedSellers: Dispatch<SetStateAction<any>>
  offerIdsDelivrey: any[]
  checkedSellers: any
  delivery: any[]
  setDelivery: Dispatch<SetStateAction<any[]>>
}) => {
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: groupedProducts.length == 0 ? 1 : 0 }}
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.cartContainer}>
        <Body.B16 text={t('cart.cart')} color={colors.goodBlack} fontWeight={'Bold'} />
        {groupedProducts.length == 0 && !isLoading && (
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: 10,
            }}
          >
            <Image source={EmptyCart} />
            <Body.B16
              text={t('cart.empty_cart')}
              color={colors.goodBlack}
              fontWeight={'Bold'}
            />
            <Body.B14 text={t('cart.add_to_cart')} color={colors.disabled} />
          </View>
        )}
        {groupedProducts.map((item) => {
          const offerIds = selectedOffers.map((offer) => offer.offerId)
          const isSellerChecked =
            item.cartLines.every((item) => offerIds.includes(item.offer.id)) ??
            checkedSellers[item.sellerId]
          const newTotal = calculateTotalAmount(item.cartLines, offerIds)
          return (
            <View
              key={item.sellerId}
              style={{
                height: '100%',

                flex: 1,
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {/* Uncomment this line if you want to display seller information */}
              {/* <Seller seller={sellerData.seller} /> */}
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Checkbox.Android
                  style={{
                    borderRadius: 20, // Adjust the border radius as needed
                    borderColor: colors.primary, // Border color when unchecked
                  }}
                  color={colors.primary}
                  status={isSellerChecked ? 'checked' : 'unchecked'}
                  onPress={() =>
                    handleSellerCheckboxPress(
                      isSellerChecked,
                      setCheckedSellers,
                      checkedSellers,
                      item.sellerId,
                      item.cartLines,
                      delivery,
                      setSelectedOffers
                    )
                  }
                />
                <TouchableOpacity
                  onPress={() =>
                    navigation?.navigate('StoreDetail', {
                      id: item.id,
                      type: 'store',
                    })
                  }
                >
                  <Body.B15
                    text={item.storeName}
                    style={{ textTransform: 'capitalize' }}
                    fontWeight={'Bold'}
                    color={colors.drak}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <View style={{ paddingHorizontal: 6, flex: 1 }}>
                    <DividerDot />
                  </View>

                  <Body.B14
                    text={formatPrice(newTotal) + ' ' + t('common.DA')}
                    color={colors.disabled}
                    fontWeight={'Medium'}
                  />
                </View>
              </View>
              {item.cartLines.map((product) => {
                const deliveryData = renderDeliveryPrices({
                  t,
                  offerId: product.offer.id,
                  home: product.offer.deliveryPrice?.home,
                  stopdesk: product.offer.deliveryPrice?.stopdesk,
                  deliveryCompanyId: product.offer.deliveryPrice?.deliveryCompanyId,
                })
                return (
                  <View style={{ rowGap: 4 }} key={product?.cartLineId}>
                    <CartItem
                      key={product?.id}
                      id={product.offer?.id}
                      title={product.offer?.title}
                      price={product.offer?.price}
                      discount={product.offer?.discount}
                      isStoreVerified={item?.isStoreVerified}
                      amount={product.amount}
                      deliveryMode={product?.offer?.deliveryMode}
                      deliveryPrice={product.offer.deliveryPrice}
                      delivery={
                        product?.offer?.deliveryPrice?.home ||
                        product?.offer?.deliveryPrice?.stopdesk
                      }
                      offerIdsDelivrey={offerIdsDelivrey}
                      setSelectedOffers={setSelectedOffers}
                      deliveries={delivery}
                      isFavorite={product.offer.favoritedByUser}
                      setProductData={setProductData}
                      updateAmountToOfferMutation={updateAmountToOfferMutation}
                      image={
                        product.offer.pictures[0]?.id
                          ? {
                              uri: `${Config.BASE_URL}/${product.offer.pictures[0]?.path}`,
                            }
                          : EmptyImg
                      }
                      storeName={item.storeName}
                      storeId={item.id}
                      t={t}
                      navigation={navigation}
                      checkedItem={selectedOffers.some(
                        (offer) => offer.offerId === product.offer.id
                      )}
                      setSellerChecked={(checked: boolean) =>
                        setCheckedSellers((prevCheckedSellers: any) => ({
                          ...prevCheckedSellers,
                          [item.sellerId]: checked,
                        }))
                      }
                      removeBottomSheetRef={removeBottomSheetRef}
                    />
                    {(product.offer.deliveryPrice?.home ||
                      product.offer.deliveryPrice?.stopdesk) && (
                      <AppDropDownSelect
                        search={false}
                        data={deliveryData}
                        defaultValue={{
                          id: 2,
                          name: `🚚  ${t('delivery.home_delivery')} - ${+product.offer.deliveryPrice?.home} ${t('common.DA')}`,
                          offerId: product.offer.id,
                          price: product.offer.deliveryPrice?.home,
                          deliveryType: 2,
                          deliveryCompanyId: product.offer.deliveryPrice?.deliveryCompanyId,
                        }}
                        extraStyles={{ height: 36 }}
                        onSelect={(selectedItem) => {
                          setDelivery((prevDelivery) =>
                            prevDelivery.map((item) => {
                              if (item.offerId === selectedItem.offerId) {
                                return { ...item, deliveryType: selectedItem.deliveryType }
                              } else return item
                            })
                          )
                          setSelectedOffers((prevOffers) =>
                            prevOffers.map((item) => {
                              if (item.offerId === selectedItem.offerId) {
                                return {
                                  ...item,
                                  deliveryType: selectedItem.deliveryType,
                                  deliveryPrice: selectedItem.price,
                                }
                              } else return item
                            })
                          )
                        }}
                        buttonTextAfterSelection={(selectedItem) => {
                          return selectedItem.name
                        }}
                        rowTextForSelection={(item) => {
                          return item.name
                        }}
                      />
                    )}
                  </View>
                )
              })}
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}

export default CartContainer
