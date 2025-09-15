import React from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator, Image } from 'react-native'
import colors from '@config/colors'
import { ArrowLeft } from 'lucide-react-native'
import styles from './style'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import Body from '@components/Text/Body'
import EmptyFav from '@assets/png/nofav.png'
import TabSwitcher from '@components/TabSwitcher'
import { useFavoriteScreenpresenter } from './FavoriteScreen.presenter'
import { renderCards } from './renders/renders'
import { t } from 'i18next'
import AuthCard from '@components/AuthCard/AuthCard'
import { exit } from '@utils/general'

const HeaderScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => (
  <View style={styles.header}>
    <TouchableOpacity style={styles.p10} onPress={() => exit(navigation)}>
      <ArrowLeft size={24} color={colors.drak} />
    </TouchableOpacity>
    <Text style={styles.headerText}>{t('nav.favourites')}</Text>
    <View style={styles.p10} />
  </View>
)
const FavoriteScreen: React.FC<{
  navigation: NavigationProp<ParamListBase>
}> = ({ navigation }) => {
  const {
    activeTab,
    setActiveTab,
    items,
    productIsLoading,
    productData,
    sellerData,
    loggedin,
    loadMoreProduct,
    loadMoreSeller,
    refreshPage,
  } = useFavoriteScreenpresenter({ navigation })
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }

  return (
    <View style={styles.mainContainer}>
      <HeaderScreen navigation={navigation} />
      <TabSwitcher items={items} activeTab={activeTab} setActiveTab={setActiveTab} />
      <>{renderContent()}</>
    </View>
  )

  function renderContent() {
    if (productIsLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size={50} color={colors.primary} />
        </View>
      )
    }
    return <>{renderViews()}</>
  }
  function renderViews() {
    if (activeTab === 1) {
      if (productData?.length == 0) {
        return (
          <View style={styles.emptyContainer}>
            <Image source={EmptyFav} />
            <Body.B16 text={t('empty.no_fav')} fontWeight="Bold" color={colors.goodBlack} />
            <Body.B14 text={t('empty.empty_fav_product')} color={colors.disabled} />
          </View>
        )
      }
      return renderCards(
        productData,
        'product',
        navigation,
        loggedin,
        loadMoreProduct,
        refreshPage,
        productIsLoading
      )
    }
    if (sellerData?.length == 0) {
      return (
        <View style={styles.emptyContainer}>
          <Image source={EmptyFav} />
          <Body.B16 text={t('empty.no_fav')} fontWeight="Bold" color={colors.goodBlack} />
          <Body.B14 text={t('empty.empty_fav_sellers')} color={colors.disabled} />
        </View>
      )
    }
    return (
      <>
        {sellerData &&
          renderCards(
            [...(sellerData ?? [])],
            'store',
            navigation,
            loggedin,
            loadMoreSeller,
            refreshPage,
            productIsLoading
          )}
      </>
    )
  }
}

export default FavoriteScreen
