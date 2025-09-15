import React from 'react'
import { Pressable, View } from 'react-native'
import SegmentedController from './components/SegmentedController/SegmentedController'
import MainHeader from '@components/MainHeader'
import { List, LayoutGrid } from 'lucide-react-native'
import colors from '@config/colors'
import SideBar from './components/SideBar/SideBar'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import Body from '@components/Text/Body'
import { useCategoryScreenPresenter } from './CategoryScreen.presenter'
import { renderSkeleton } from './renders/renders'
import FilterBottomSheet from '@components/FilterBottomSheet'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import ListeCards from './components/ListeCards/ListeCards'
import { MainStackParamList } from '@Types/global.types'

const CategoryScreen: React.FC<{
  navigation: BottomTabNavigationProp<MainStackParamList, 'Category'>
}> = ({ navigation }) => {
  const {
    styles,
    isGrid,
    setIsGrid,
    options,
    selectedIndex,
    setSelectedIndex,
    activeItem,

    activeName,
    t,
    bottomSheetRef,
    filterSnapPoints,
    loadingProduct,
    loadingStore,
    loggedin,
    guestSheetRef,
    snapPoints,
    fetchingStore,
    loadStores,
    loadProducts,
    products,
    fetchingProducts,
    refeshProducts,
    refeshStores,
    stores,
    forceLoading,
    cards,
    handleSelected,
    currentTitle,
    handleBreadcrumb,
    handleAuth,
  } = useCategoryScreenPresenter({ navigation })

  return (
    <View style={styles.mainContainer}>
      {/* Main Header */}
      <MainHeader
        bottomSheetRef={bottomSheetRef}
        includeTags={false}
        searchText={t('common.Search')}
        navigation={navigation}
        handleAuth={handleAuth}
      />
      {/* MainContent */}
      <View style={styles.mainContent}>
        {/* SideBar */}
        <View style={styles.firstPart}>
          <SideBar
            loading={forceLoading}
            activeName={activeName}
            items={cards}
            currentTitle={currentTitle}
            activeItem={activeItem}
            handleSelected={handleSelected}
            handleBreadcrumb={handleBreadcrumb}
          />
        </View>
        {/* Content */}
        <View style={styles.secondPart}>
          {/* Segmentation */}
          <View style={styles.contentBar}>
            <SegmentedController
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
              options={options}
              color={colors.purpleColor}
              textSize={12}
            />

            <Pressable
              style={styles.switcherButton}
              onPress={() => {
                setIsGrid((prev) => !prev)
              }}
            >
              {isGrid ? (
                <LayoutGrid color={colors.drak} size={24} />
              ) : (
                <List color={colors.drak} size={24} />
              )}
            </Pressable>
          </View>
          {/* Content title */}
          <View style={styles.contentHeader}>
            <Body.B14
              color={colors.goodBlack}
              fontWeight={'Bold'}
              style={{ marginBottom: 10 }}
              text={currentTitle}
            />
            {/* Content */}
            {/* <ScrollView
              automaticallyAdjustKeyboardInsets
              contentContainerStyle={styles.container}
            > */}
            {loadingProduct || loadingStore || forceLoading ? (
              renderSkeleton()
            ) : (
              <View style={styles.content}>
                {stores &&
                  products &&
                  (selectedIndex === 0 ? (
                    <ListeCards
                      cardType={'store'}
                      data={stores}
                      isFetching={fetchingStore}
                      isGrid={isGrid}
                      isLoading={loadingStore}
                      loadMore={loadStores}
                      loggedin={loggedin}
                      logoutBottomSheetRef={guestSheetRef}
                      navigation={navigation}
                      onRefresh={refeshStores}
                      styles={styles}
                    />
                  ) : (
                    <ListeCards
                      cardType={'product'}
                      data={products}
                      isFetching={fetchingProducts}
                      isGrid={isGrid}
                      isLoading={loadingProduct}
                      loadMore={loadProducts}
                      loggedin={loggedin}
                      logoutBottomSheetRef={guestSheetRef}
                      navigation={navigation}
                      onRefresh={refeshProducts}
                      styles={styles}
                    />
                  ))}
              </View>
            )}
            {/* </ScrollView> */}
          </View>
        </View>
      </View>
      <FilterBottomSheet
        bottomSheetRef={bottomSheetRef}
        snapPoints={filterSnapPoints}
        navigation={navigation}
      />
      <BottomGuest
        bottomSheetRef={guestSheetRef}
        navigation={navigation}
        snapPoints={snapPoints}
      />
    </View>
  )
}

export default CategoryScreen
