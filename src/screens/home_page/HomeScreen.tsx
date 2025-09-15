import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native'
import MainHeader from '@components/MainHeader'
import { HomeScreenProps } from '@Types/global.types'
import { StoreTop } from '@Types/store.types'
import TopContentSection from '@components/TopContentSection'
import MainContainer from '@components/MainContainer'
import { useHomeScreenPresenter } from './HomeScreen.presenter'
import { renderProducts, renderStores } from './renders/renders'
import { t } from 'i18next'
import FilterBottomSheet from '@components/FilterBottomSheet'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import { ReactNode, RefObject } from 'react'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import VideoCard from '@components/VideoCard'
import HomePageBuilder from '@screens/home_page/components/HomePageBuilder'
import BuilderLoading from './components/BuilderLoading'
import i18n from '@i18n/i18n.config'
import colors from '@config/colors'
const ContainerHome = ({
  bottomSheetRef,
  activeTag,
  children,
  navigation,
  handleAuth,
  isLoading,
  onRefresh,
}: {
  navigation: NavigationProp<ParamListBase>
  handleAuth: (() => boolean) | undefined
  activeTag: string
  bottomSheetRef: RefObject<BottomSheetMethods>
  children: ReactNode
  isLoading: boolean
  onRefresh: () => void
}) => (
  <ScrollView
    showsVerticalScrollIndicator={false}
    automaticallyAdjustKeyboardInsets
    contentContainerStyle={styles.MainContainer}
    refreshControl={
      <RefreshControl
        colors={[colors.mainColor]}
        tintColor={colors.mainColor}
        refreshing={isLoading}
        onRefresh={onRefresh}
      />
    }
  >
    {/* Main Header */}
    <View style={{ backgroundColor: 'white' }}>
      <MainHeader
        bottomSheetRef={bottomSheetRef}
        activeTag={activeTag}
        includeTags={true}
        navigation={navigation}
        handleAuth={handleAuth}
      />
    </View>
    {children}
  </ScrollView>
)
const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const {
    activeTag,
    bottomSheetRef,
    filterSnapPoints,
    loggedin,
    logoutBottomSheetRef,
    snapPoints,
    handleAuth,
    dataHomePage,
    loadingSection,
    handleTagPress,
    handleRefetch,
    refetchGlobal,
  } = useHomeScreenPresenter({ navigation })
  return (
    <>
      <ContainerHome
        {...{
          activeTag,
          bottomSheetRef,
          handleAuth,
          navigation,
          isLoading: loadingSection,
          onRefresh: () => handleRefetch(),
        }}
      >
        {loadingSection ? (
          <BuilderLoading />
        ) : (
          dataHomePage?.pages &&
          dataHomePage.pages?.length > 0 && (
            <HomePageBuilder
              refetchGlobal={refetchGlobal}
              handleTagPress={handleTagPress}
              activeTag={activeTag}
              navigation={navigation}
              loggedin={loggedin}
              sections={dataHomePage.pages[0].sections}
              lang={i18n.language}
              logoutBottomSheetRef={logoutBottomSheetRef}
            />
          )
        )}
      </ContainerHome>
      {/* Filter Products */}
      <FilterBottomSheet
        snapPoints={filterSnapPoints}
        bottomSheetRef={bottomSheetRef}
        navigation={navigation}
      />
      <BottomGuest
        snapPoints={snapPoints}
        navigation={navigation}
        bottomSheetRef={logoutBottomSheetRef}
      />
    </>
  )
}
const styles = StyleSheet.create({
  MainContainer: {
    paddingTop: 10,
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
})
export default HomeScreen
