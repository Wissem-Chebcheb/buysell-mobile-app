/* eslint-disable @typescript-eslint/no-explicit-any */
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import useDashboardScreenPresenter from './DashboardScreen.presenter'
import ProductContainer from './components/ProductContainer'
import ClientsContainer from './components/ClientsContainer'
import StatsContainer from './components/StatsContainer'
import TaskContainer from './components/TaskContainer'
import Header from './components/Header'
import { RefreshControl, ScrollView, View } from 'react-native'
import styles from './style'
import WithoutDocBanner from './components/WithoutDocBanner'
import colors from '@config/colors'
import Config from 'react-native-config'

const DashboardScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  const {
    data,
    storeStats,
    products,
    loading,
    seller,
    taskData,
    taskIsLoading,
    customers,
    customersIsLoading,
    refreshScreen,
    SellerHasAlert,
    getMessageAlertSeller,
    averageRating,
  } = useDashboardScreenPresenter({ navigation })
  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={refreshScreen}
          colors={[colors.mainColor]}
          tintColor={colors.mainColor}
        />
      }
    >
      <Header
        profilePath={`${Config.BASE_URL}/${seller?.profilePath}`}
        tradName={seller?.name}
        address={seller?.stores?.[0]?.address?.fullAddress}
        navigation={navigation}
        ratingSeller={averageRating}
        isStoreVerified={!SellerHasAlert()}
      />
      {['without_document', 'pending', 'processing', 'rejected'].includes(
        seller?.status ?? ''
      ) && (
        <WithoutDocBanner
          status={seller?.status}
          message={getMessageAlertSeller()}
          navigation={navigation}
        />
      )}

      <View style={styles.dashboardContainer}>
        <ScrollView style={styles.flex1}>
          <View style={styles.gap10}>
            <StatsContainer navigation={navigation} data={storeStats} />
            <ProductContainer
              seller={seller}
              products={products}
              loading={loading}
              navigation={navigation}
            />

            <TaskContainer
              taskData={taskData?.tasks}
              taskIsLoading={taskIsLoading}
              navigation={navigation}
            />

            <ClientsContainer
              customers={customers}
              customersIsLoading={customersIsLoading}
              navigation={navigation}
            />
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  )
}

export default DashboardScreen
