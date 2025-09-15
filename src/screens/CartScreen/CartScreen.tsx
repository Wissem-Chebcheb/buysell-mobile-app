import ConfirmationBottomSheet from './components/ConfirmationBottomSheet/ConfirmationBottomSheet'
import CartBottomSheet from './components/CartBottomSheet/CartBottomSheet'
import RemoveBottomSheet from './components/RemoveBottomSheet/RemoveBottomSheet'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { View, ActivityIndicator } from 'react-native'
import { useCartScreenPresenter } from './CartScreen.presenter'
import BottomContainer from './components/BottomContainer'
import CartContainer from './components/CartContainer'
import Header from './components/Header'
import colors from '@config/colors'
import { t } from 'i18next'
import DeleteAddressConfirmationBottomSheet from '@screens/AddressesScreen/components/DeleteConfirmationBottomSheet'
import AuthCard from '@components/AuthCard/AuthCard'

const CartScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  const {
    isLoading,
    updateAmountToOfferMutation,
    cartGroupedProducts,
    updateAmountToOfferIsLoading,
    total,
    totalDelivery,
    selectedOffers,
    setSelectedOffers,
    createOrderMutation,
    createOrderIsLoading,
    deliveryDropdownRef,
    cartBottomSheetRef,
    confirmBottomSheetRef,
    removeBottomSheetRef,
    snapPoints,
    removeSnapPoints,
    refetch,
    styles,
    productData,
    setProductData,
    addressDataState,
    addressIsLoading,
    selectedAddressId,
    deleteAddressId,
    setDeleteAddressId,
    deleteAddressSnapPoints,
    addressRefetch,
    deleteAddressIsLoading,
    deleteAddressMutation,
    deleteAddressBottomRef,
    loggedin,
    offerIdsDelivrey,
    updateDefaultAddress,
    containerTranslateY,
    toggleDrawer,
    checkedSellers,
    setCheckedSellers,
    delivery,
    setDelivery,
    isDrawerOpen,
    hasValidDeliveryMode,
  } = useCartScreenPresenter({ navigation })

  const handleSelect = async (id: string) => {
    await updateDefaultAddress({ id })
      .unwrap()
      .then((resp) => {
        addressRefetch()
        refetch()
        toggleDrawer(true)
      })
  }

  if (isLoading) {
    return (
      <View style={styles.flexCenter}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }
  return (
    <>
      <View style={styles.mainContainer}>
        <Header
          open={isDrawerOpen}
          toggleDrawer={toggleDrawer}
          navigation={navigation}
          t={t}
          styles={styles}
        />
        <View style={styles.listContainer}>
          <CartContainer
            groupedProducts={cartGroupedProducts}
            updateAmountToOfferMutation={updateAmountToOfferMutation}
            deliveryDropdownRef={deliveryDropdownRef}
            removeBottomSheetRef={removeBottomSheetRef}
            t={t}
            styles={styles}
            isLoading={isLoading}
            selectedOffers={selectedOffers}
            setSelectedOffers={setSelectedOffers}
            navigation={navigation}
            setProductData={setProductData}
            offerIdsDelivrey={offerIdsDelivrey}
            checkedSellers={checkedSellers}
            setCheckedSellers={setCheckedSellers}
            delivery={delivery}
            setDelivery={setDelivery}
          />
          {cartGroupedProducts.length > 0 && (
            <BottomContainer
              updateAmountToOfferIsLoading={updateAmountToOfferIsLoading}
              hasOffers={selectedOffers.length > 0}
              hasValidDeliveryMode={hasValidDeliveryMode}
              confirmBottomSheetRef={confirmBottomSheetRef}
              total={total}
              totalDelivery={totalDelivery}
              addressIsLoading={addressIsLoading}
              navigation={navigation}
              handleSelect={handleSelect}
              addressDataState={addressDataState}
              setDeleteAddressId={setDeleteAddressId}
              deleteConfirmationBottomSheetRef={deleteAddressBottomRef}
              t={t}
              toggleDrawer={toggleDrawer}
              containerTranslateY={containerTranslateY}
              offerIdsDelivrey={offerIdsDelivrey}
              styles={styles}
            />
          )}
        </View>

        <RemoveBottomSheet
          bottomSheetRef={removeBottomSheetRef}
          snapPoints={removeSnapPoints}
          productData={productData}
          setSelectedOffers={setSelectedOffers}
          setCheckedSellers={setCheckedSellers}
        />
        <ConfirmationBottomSheet
          setCheckedSellers={setCheckedSellers}
          bottomSheetRef={confirmBottomSheetRef}
          cartBottomSheetRef={cartBottomSheetRef}
          createOrderIsLoading={createOrderIsLoading}
          snapPoints={snapPoints}
          navigation={navigation}
          createOrderMutation={createOrderMutation}
          selectedOffers={selectedOffers}
          setSelectedOffers={setSelectedOffers}
          selectedAddressId={selectedAddressId}
          refetch={refetch}
          toggleDrawer={toggleDrawer}
        />
        <DeleteAddressConfirmationBottomSheet
          bottomSheetRef={deleteAddressBottomRef}
          deleteAddressButtomSheetRef={deleteAddressBottomRef}
          deleteAddressLoading={deleteAddressIsLoading}
          deleteAddressMutation={deleteAddressMutation}
          snapPoints={deleteAddressSnapPoints}
          addressId={deleteAddressId}
          refetch={addressRefetch}
        />
      </View>
      <CartBottomSheet
        bottomSheetRef={cartBottomSheetRef}
        snapPoints={snapPoints}
        navigation={navigation}
      />
    </>
  )
}

export default CartScreen
