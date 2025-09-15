/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSearchResultScreenPresenter } from './SearchResultScreen.presenter'
import { View, FlatList } from 'react-native'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import StoreSmallCard from '@components/StoreSmallCard'
import { ActivityIndicator } from 'react-native-paper'
import EmptyProduct from '@assets/png/noproduct.png'
import MainHeader from '@components/MainHeader'
import { ArrowLeft, BadgeCheck, Search } from 'lucide-react-native'
import { renderCards } from './renders/renders'
import Config from 'react-native-config'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import styles from './style'
import React from 'react'
import FilterBottomSheet from '@components/FilterBottomSheet'
import TagsList from './components/TagsList/TagsList'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import Animated, { FadeInDown } from 'react-native-reanimated'

const SearchResultScreen: React.FC<{
  navigation: NavigationProp<ParamListBase>
  route: any
}> = ({ navigation, route }) => {
  const {
    activeTag,
    setActiveTag,
    storesProductData,
    productLoading,
    t,
    bottomSheetRef,
    filterSnapPoints,
    setSearchParams,
    tags,
    searchText,
    removeTag,
    loggedin,
    guestSheetRef,
    snapPoints,
    handleGoBack,
    handleDetail,
    handleDetailStore,
    handleAuth,
  } = useSearchResultScreenPresenter({ route, navigation })

  if (productLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <ArrowLeft size={24} color={colors.drak} onPress={handleGoBack} />
        <MainHeader
          notificationFilter={tags.length > 0 ? tags.length : ''}
          bottomSheetRef={bottomSheetRef}
          activeTag={activeTag}
          setActiveTag={setActiveTag}
          includeTags={false}
          searchText={t('common.search')}
          navigation={navigation}
          includeIcons={false}
          handleAuth={handleAuth}
        />
        <View />
      </View>
      <TagsList removeTag={removeTag} styles={styles.tagsContainer} tags={tags} />
      <View style={{ padding: 10, gap: 10, backgroundColor: colors.white }}>
        <View style={styles.headerContainer}>
          <Body.B12 text={t('common.Vendor')} color={colors.headerText} fontWeight={'Bold'} />
          {/* <TouchableOpacity onPress={navigateToCategory}>
            <Body.B12
              text={t('common.see_all')}
              color={colors.purpleColor}
              fontWeight={'Bold'}
            />
          </TouchableOpacity> */}
        </View>
        <FlatList
          data={storesProductData?.stores?.stores}
          keyExtractor={(item, index) => index.toString()}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.delay(100 * index)
                .duration(700)
                .springify()
                .damping(12)}
              style={styles.sellersContainer}
            >
              <StoreSmallCard
                logoutBottomSheetRef={guestSheetRef}
                id={item?.id}
                logo={
                  item?.profilePath
                    ? {
                        uri: `${Config.BASE_URL}/${item?.profilePath}`,
                      }
                    : EmptyProduct
                }
                title={item.storeName}
                isStoreVerified={item?.isStoreVerified}
                description={item.description}
                number={item?.offerCount}
                rating={item?.averageRating}
                totalRatings={item?.reviewCount}
                type={1}
                onPress={() => handleDetailStore(item.id)}
              />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                }}
              >
                <Body.B12
                  text={item?.storeName}
                  style={{ maxWidth: '65%' }}
                  numberOfLines={1}
                  fontWeight={'SemiBold'}
                  textAlign={'center'}
                />
                {item?.isStoreVerified && (
                  <BadgeCheck size={22} color={colors.white} fill={colors.goodGreen} />
                )}
              </View>
            </Animated.View>
          )}
        />
      </View>

      <View style={{ padding: 10 }}>
        <Body.B16
          text={t('common.product')}
          color={colors.headerText}
          fontWeight={'SemiBold'}
        />
      </View>
      <View style={styles.NullResultContainer}>
        {storesProductData?.offers?.offers?.length == 0 ? (
          <View style={styles.emptyContainer}>
            <Search color={colors.inputPlaceHolder} size={100} strokeWidth={0.7} />
            <Body.B16 text={t('common.no_result')} fontWeight={'Bold'} />
            <Body.B14
              textAlign={'center'}
              text={`${t('common.sorry_search')} ${searchText}`}
              fontWeight={'Regular'}
              color={colors.disabled}
            />
          </View>
        ) : (
          storesProductData &&
          renderCards(
            storesProductData?.offers?.offers,
            'product',
            navigation,
            guestSheetRef,
            handleDetail,
            loggedin
          )
        )}
      </View>
      {/* Filter offers */}
      <FilterBottomSheet
        snapPoints={filterSnapPoints}
        bottomSheetRef={bottomSheetRef}
        navigation={navigation}
        setSearchParams={setSearchParams}
      />
      <BottomGuest
        bottomSheetRef={guestSheetRef}
        navigation={navigation}
        snapPoints={snapPoints}
      />
    </View>
  )
}

export default SearchResultScreen
