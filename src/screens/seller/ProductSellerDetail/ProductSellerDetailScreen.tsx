/* eslint-disable @typescript-eslint/no-explicit-any */
import useProductSellerDetailPresenter from './ProductSellerDetailScreen.presenter'
import PrimaryButton from '@components/basic/buttons/primary_button'
import ProductItemDetail from '@components/ProductIemDetail'
import AppButton from '@components/basic/buttons/app_button'
import { ActivityIndicator, Switch } from 'react-native-paper'
import Body from '@components/Text/Body'
import { View } from 'react-native'
import colors from '@config/colors'
import generalStyles from './style'
import EmptyImg from '@assets/png/empty.png'
import Config from 'react-native-config'
import StatusBottomSheet from '../ProductListScreen/components/StatusBottomSheet'
import ActionBottomSheet from '../ProductListScreen/components/ActionBottomSheet'
import i18next from 'i18next'
import Toast from 'react-native-toast-message'
import ConfirmationEditProduct from '@components/ConfirmationEditProduct'
const ProductSellerDetailScreen = ({ navigation, route }: { navigation: any; route: any }) => {
  const {
    isDisabled,
    setIsDisabled,
    onToggleDisabled,
    offer,
    statusBottomSheetRef,
    bottomSheetRef,
    snapPoints,
    handleSheetChanges,
    t,
    statusSeller,
    hasActiveOrders,
    confirmationEditRef,
  } = useProductSellerDetailPresenter({ route })
  const styles = generalStyles(i18next.language)
  const path = offer?.picture_path
  const handleEditProduct = () => {
    if (hasActiveOrders) {
      Toast.show({
        text1: t('seller_offers.active_orders'),
        type: 'error',
        visibilityTime: 4000,
      })
      return
    }
    confirmationEditRef.current?.snapToIndex(0)
  }
  return (
    <>
      <View style={styles.mainContainer}>
        {offer ? (
          <>
            <View>
              <ProductItemDetail
                rejectionReason={offer?.rejectionReason}
                deliveryMode={offer?.offer_delivery_mode || 'none'}
                deliveryCompany={offer?.deliveryCompanies}
                id={offer?.offer_disc_id}
                title={offer?.offer_title}
                storeName={offer?.store_name}
                views={offer.offer_total_views || 0}
                image={
                  path
                    ? {
                        uri: `${Config.BASE_URL}/${path}`,
                      }
                    : EmptyImg
                }
                hasNoImage={!path}
                status={offer.offer_status}
                price={+offer.offer_price}
                discount={offer.offer_discount}
                totalprice={offer.totalPrice || '0'}
                totalamout={offer.totalAmount || '0'}
                createdAt={offer.offer_created_at}
                updateAt={offer.offer_updated_at}
                t={t}
              />
              <View style={styles.switchContainer}>
                <Body.B16
                  text={t('seller_offers.disabled_offer')}
                  color={colors.goodBlack}
                  fontWeight={'Bold'}
                />
                <Switch
                  color={colors.primary}
                  value={isDisabled}
                  onValueChange={onToggleDisabled}
                  disabled={
                    offer?.offer_status != 'disabled' && offer?.offer_status != 'active'
                  }
                />
              </View>
            </View>
            <View style={styles.bottomContainer}>
              <AppButton
                text={t('seller_offers.remove')}
                style={styles.deleteButton}
                textStyle={{ color: colors.notificationColor }}
                onPress={() => {
                  bottomSheetRef.current?.snapToIndex(0)
                }}
              />
              <PrimaryButton text={t('seller_offers.edit')} onPress={handleEditProduct} />
            </View>
            <StatusBottomSheet
              selectedProductId={offer.offer_id}
              bottomSheetRef={statusBottomSheetRef}
              handleSheetChanges={handleSheetChanges}
              snapPoints={snapPoints}
              setIsDisabled={setIsDisabled}
              t={t}
            />
            <ActionBottomSheet
              selectedProductId={offer.offer_id}
              bottomSheetRef={bottomSheetRef}
              handleSheetChanges={handleSheetChanges}
              snapPoints={snapPoints}
              navigation={navigation}
              status={statusSeller}
              statusOffer={offer.offer_status}
              t={t}
            />
          </>
        ) : (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator color={colors.primary} size={50} />
          </View>
        )}
      </View>
      <ConfirmationEditProduct
        bottomSheetRef={confirmationEditRef}
        navigation={navigation}
        productSelected={offer?.offer_id}
      />
    </>
  )
}

export default ProductSellerDetailScreen
