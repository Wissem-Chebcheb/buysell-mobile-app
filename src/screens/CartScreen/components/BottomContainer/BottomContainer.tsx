import { View, TouchableOpacity, Animated, StyleSheet } from 'react-native'
import { ChevronUp, Truck } from 'lucide-react-native'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import colors from '@config/colors'
import { formatPrice } from '@utils/format'
import { ActivityIndicator } from 'react-native-paper'
import BottomSheet from '@gorhom/bottom-sheet'
import AddressContainer from '../AddressContainer'
import { DimHeight } from '@utils/constants'

const BottomContainer = ({
  total,
  totalDelivery,
  updateAmountToOfferIsLoading,
  hasOffers,
  confirmBottomSheetRef,
  t,
  styles,
  addressIsLoading,
  navigation,
  handleSelect,
  addressDataState,
  setDeleteAddressId,
  deleteConfirmationBottomSheetRef,
  containerTranslateY,
  toggleDrawer,
  hasValidDeliveryMode,
}: {
  total: number
  totalDelivery: number
  updateAmountToOfferIsLoading: boolean
  confirmBottomSheetRef: React.RefObject<BottomSheet> | null
  hasOffers: boolean
  t: (key: string) => string
  styles: any
  addressIsLoading: boolean
  navigation: any
  handleSelect: (id: string) => void
  addressDataState: any
  setDeleteAddressId: any
  deleteConfirmationBottomSheetRef: any
  containerTranslateY: Animated.AnimatedInterpolation<string | number>
  toggleDrawer: () => void
  hasValidDeliveryMode: boolean
}) => {
  const handleOrder = () => {
    if (hasValidDeliveryMode && !addressDataState.some((item: any) => item?.isDefault)) {
      toggleDrawer()
      return
    }
    confirmBottomSheetRef?.current?.snapToIndex(0)
  }
  return (
    <View style={componentStyles.container}>
      <Animated.View
        style={[
          componentStyles.bottomContainerWrapper,
          { transform: [{ translateY: containerTranslateY }] },
        ]}
      >
        <View style={componentStyles.drawer}>
          <AddressContainer
            fromCart={true}
            addressIsLoading={addressIsLoading}
            navigation={navigation}
            handleSelect={handleSelect}
            addressDataState={addressDataState}
            setDeleteAddressId={setDeleteAddressId}
            deleteConfirmationBottomSheetRef={deleteConfirmationBottomSheetRef}
          />
        </View>
      </Animated.View>
      <View style={styles.bottomContainer}>
        <View style={{}}>
          <View style={[styles.rowContainer, componentStyles.iconContainer]}>
            <TouchableOpacity onPress={() => toggleDrawer()} style={componentStyles.iconSpace}>
              <ChevronUp color={colors.goodBlack} size={20} />
              <Truck color={colors.goodBlack} size={20} />
            </TouchableOpacity>
          </View>
          <View style={{ rowGap: 3 }}>
            <View style={styles.rowContainer}>
              <Body.B12
                text={t('common.prix') + ' ' + t('cart.total')}
                color={colors.goodBlack}
              />
              {updateAmountToOfferIsLoading ? (
                <View style={styles.totalLoadingContainer}>
                  <ActivityIndicator size={18} color={colors.primary} />
                </View>
              ) : (
                <Body.B12
                  text={formatPrice(total) + ' ' + t('common.DA')}
                  color={colors.goodBlack}
                  fontWeight={'Bold'}
                />
              )}
            </View>
            <View style={styles.rowContainer}>
              <Body.B12 text={t('delivery.delivery_fees')} color={colors.goodBlack} />
              {updateAmountToOfferIsLoading ? (
                <View style={styles.totalLoadingContainer}>
                  <ActivityIndicator size={18} color={colors.primary} />
                </View>
              ) : (
                <Body.B12
                  text={formatPrice(totalDelivery) + ' ' + t('common.DA')}
                  color={colors.goodBlack}
                  fontWeight={'Bold'}
                />
              )}
            </View>
          </View>
          <View
            style={{
              marginVertical: 3,
              height: 1,
              width: '100%',
              backgroundColor: colors.dividerColor,
            }}
          ></View>
          <View style={styles.rowContainer}>
            <Body.B14 text={t('cart.total')} color={colors.goodBlack} fontWeight={'Bold'} />
            {updateAmountToOfferIsLoading ? (
              <View style={styles.totalLoadingContainer}>
                <ActivityIndicator size={20} color={colors.primary} />
              </View>
            ) : (
              <Body.B14
                text={formatPrice(total + totalDelivery) + ' ' + t('common.DA')}
                color={colors.goodBlack}
                fontWeight={'Bold'}
              />
            )}
          </View>
        </View>
        <AppButton
          disabled={!hasOffers}
          onPress={handleOrder}
          text={t('cart.order')}
          backgroundColor={colors.secondary}
          style={styles.connectButton}
          textStyle={styles.connectButtonText}
        />
      </View>
    </View>
  )
}

const componentStyles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  bottomContainerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  iconSpace: {
    paddingHorizontal: 20,
    borderRadius: 100,
  },
  drawer: {
    backgroundColor: 'white',
    padding: 20,
    height: DimHeight * 0.59, // Adjust this value to match the outputRange in containerTranslateY
  },
  listItem: {
    height: 30,
    backgroundColor: '#f0f0f0',
    marginBottom: 10,
    borderRadius: 5,
  },
})

export default BottomContainer
