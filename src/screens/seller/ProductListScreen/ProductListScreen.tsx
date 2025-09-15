import React from 'react'
import { View, Image, FlatList, TouchableOpacity, Text, RefreshControl } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { ArrowLeft, ArrowUpDown, Filter, Plus } from 'lucide-react-native'
import ActionBottomSheet from './components/ActionBottomSheet'
import StatusBottomSheet from './components/StatusBottomSheet'
import SortBottomSheet from './components/SortBottomSheet'
import FilterBottomSheet from './components/FilterBottomSheet'
import AppButton from '@components/basic/buttons/app_button'
import Alert from '@assets/png/alert.png'
import ActionTouchable from '@components/ActionTouchable'
import { t } from 'i18next'
import { useProductListScreenPresenter } from './ProductListScreen.presenter'
import styles from './style'
import { renderItem } from './renders/renders'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { hp, wp } from '@utils/constants'
import ConfirmationEditBottomSheet from '@components/ConfirmationEditBottomSheet'
import ConfirmationEditProduct from '@components/ConfirmationEditProduct'
import { exit } from '@utils/general'

const ProductListScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  const {
    bottomSheetRef,
    statusBottomSheetRef,
    filterBottomSheetRef,
    sortBottomSheetRef,
    snapPoints,
    sortSnapPoints,
    filterSnapPoints,
    products,
    setProducts,
    isLoading,
    selectedProductId,
    setSelectedProductId,
    loadMore,
    handleSheetChanges,
    data,
    handleAddOffre,
    status,
    refreshScreen,
    isFetching,
    mainActivity,
    onFilter,
    onSort,
    searchText,
    handleSearch,
    isReadyToShowEmpty,
    flatListRef,
    confirmationEditOffer,
    navigateToEditProduct,
    productSelected,
  } = useProductListScreenPresenter({ navigation })

  const renderFooter = () => {
    if (isLoading || isFetching) {
      return (
        <View style={{ padding: 20 }}>
          <ActivityIndicator size="small" color={colors.mainColor} />
        </View>
      )
    } else {
      return null
    }
  }

  return (
    <>
      <View style={styles.MainContainer}>
        <View style={styles.header}>
          <TouchableOpacity style={{ paddingHorizontal: 10 }} onPress={() => exit(navigation)}>
            <ArrowLeft size={24} color={colors.drak} />
          </TouchableOpacity>
          <Text style={styles.headerText}>{t('nav.my_offers')}</Text>
          <View style={{ paddingHorizontal: 10 }} />
        </View>
        <View style={styles.searchSection}>
          <AppTextInput
            inputProps={{ placeholder: `${t('common.search')}...` }}
            containerStyle={{ width: wp(50), height: hp(5) }}
            value={searchText}
            onChangeText={handleSearch}
          />
          <View style={styles.actionsContainer}>
            <ActionTouchable
              title={t('seller_offers.sort')}
              onPress={() => sortBottomSheetRef.current?.snapToIndex(0)}
              icon={<ArrowUpDown size={16} color={colors.purpleColor} />}
            />
            <ActionTouchable
              title={t('seller_offers.filter')}
              icon={<Filter size={16} color={colors.purpleColor} />}
              onPress={() => filterBottomSheetRef.current?.snapToIndex(0)}
            />
          </View>
        </View>

        <View style={styles.listContainer}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={colors.primary} size={32} />
            </View>
          ) : (
            <FlatList
              ref={flatListRef}
              data={products}
              renderItem={({ item, index }) =>
                renderItem({
                  item,
                  bottomSheetRef,
                  statusBottomSheetRef,
                  setSelectedProductId,
                  navigation,
                  index,
                  navigateToEditProduct,
                })
              }
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ gap: 10 }}
              ListFooterComponent={renderFooter}
              onEndReached={loadMore}
              refreshControl={
                <RefreshControl
                  colors={[colors.mainColor]}
                  tintColor={colors.mainColor}
                  refreshing={isLoading || isFetching}
                  onRefresh={refreshScreen}
                />
              }
              ListEmptyComponent={
                isReadyToShowEmpty && (
                  <View style={styles.emptyContainer}>
                    <Image source={Alert} style={{ width: 60, height: 60 }} />
                    <Body.B14
                      text={t('product.empty_products')}
                      color={colors.disabled}
                      textAlign={'center'}
                    />
                    <AppButton
                      icon={<Plus size={20} color={colors.primary} />}
                      onPress={handleAddOffre}
                      text={t('dashboard.new_offer')}
                      style={styles.btnStyle}
                      textStyle={styles.textStyle}
                    />
                  </View>
                )
              }
            />
          )}
        </View>
      </View>
      {!isLoading && (
        <>
          <StatusBottomSheet
            selectedProductId={selectedProductId}
            bottomSheetRef={statusBottomSheetRef}
            handleSheetChanges={handleSheetChanges}
            snapPoints={snapPoints}
            t={t}
            status={status}
          />
          <ActionBottomSheet
            selectedProductId={selectedProductId}
            bottomSheetRef={bottomSheetRef}
            status={status}
            handleSheetChanges={handleSheetChanges}
            snapPoints={snapPoints}
            t={t}
          />
          <SortBottomSheet
            bottomSheetRef={sortBottomSheetRef}
            handleSheetChanges={handleSheetChanges}
            snapPoints={sortSnapPoints}
            products={products}
            setProducts={setProducts}
            onSort={onSort}
          />
          <FilterBottomSheet
            selectedProductId={selectedProductId}
            bottomSheetRef={filterBottomSheetRef}
            handleSheetChanges={handleSheetChanges}
            snapPoints={filterSnapPoints}
            mainActivity={mainActivity ?? ''}
            onFilter={onFilter}
          />
          <ConfirmationEditProduct
            bottomSheetRef={confirmationEditOffer}
            navigation={navigation}
            productSelected={productSelected}
          />
        </>
      )}
    </>
  )
}

export default ProductListScreen
