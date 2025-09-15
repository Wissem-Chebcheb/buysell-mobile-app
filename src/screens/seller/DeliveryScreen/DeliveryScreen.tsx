import React from 'react'
import {
  FlatList,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
  Image,
} from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { NavigationProp } from '@react-navigation/native'
import Config from 'react-native-config'
import userProfile from '@assets/png/user.png'
import { SellerStackParamList } from '@Types/global.types'
import { useDeliveryScreenpresenter } from './DeliveryScreen.presenter'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import { Plus } from 'lucide-react-native'
import EmptyCompany from './components/EmptyCompany'
import EmptyPersonal from './components/EmptyPersonal'
import DeliveryItem from './components/DeliveryItem'
import { renderSkeletons } from './components/DeliveryItemSkeleton/DeliveryItemSkeleton'
import { t } from 'i18next'
import styles from './style'
import ConfirmationDialog from '@components/ConfirmationDialog'

type DeliveryScreenNavigationProp = NavigationProp<SellerStackParamList, 'Delivery'>
type Props = { navigation: DeliveryScreenNavigationProp; route: any }
type DeliveryScreenType = Readonly<Props>

export default function DeliveryScreen({ navigation, route }: DeliveryScreenType) {
  const {
    data,
    isLoading,
    isFetching,
    refetch,
    personalData,
    persnaolLoading,
    persnaolFetching,
    persnaolRefetch,
    sellerName,
    profilePath,
    bottomSheetRef,
    openDialog,
    closeDialog,
    refreshSreen,
    navigateToDeliveryPersonnel,
  } = useDeliveryScreenpresenter({
    navigation,
    route,
  })
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        {/* SELLER DELIVERY COMPANY */}
        <View style={styles.companyContainer}>
          <View style={styles.header}>
            <Body.B16 text={t('delivery.delivery_company')} fontWeight={'Bold'} />
            {data && data?.length > 0 && (
              <TouchableOpacity onPress={() => navigation.navigate('DeliveryMutation')}>
                <Plus size={25} strokeWidth={1.5} color={colors.primary} />
              </TouchableOpacity>
            )}
          </View>
          {isLoading || isFetching ? (
            renderSkeletons()
          ) : (
            <FlatList
              refreshControl={
                <RefreshControl
                  colors={[colors.mainColor]}
                  tintColor={colors.mainColor}
                  refreshing={persnaolLoading}
                  onRefresh={refreshSreen}
                />
              }
              data={data}
              keyExtractor={(item) => item.id}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={data?.length === 0 && { flex: 1 }}
              renderItem={({ item, index }) => (
                <Animated.View
                  entering={FadeInDown.delay(index * 100)
                    .duration(600)
                    .springify()
                    .damping(12)}
                >
                  <DeliveryItem
                    name={item.label || item.deliveryCompany.designation}
                    isActive={item?.isActive}
                    date={item?.updatedAt}
                    onPress={() =>
                      navigation.navigate('DeliveryMutation', { deliveryId: item.id })
                    }
                  />
                </Animated.View>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
              ListHeaderComponent={() => <View style={{ height: 2 }} />}
              ListEmptyComponent={() => (
                <EmptyCompany onAction={navigateToDeliveryPersonnel} />
              )}
            />
          )}
        </View>
        {/* PERSONAL DELIVERY */}
        <View style={styles.personalContainer}>
          <Body.B16 text={t('delivery.personal_delivery')} fontWeight={'Bold'} />
          <ScrollView
            refreshControl={
              <RefreshControl
                colors={[colors.mainColor]}
                tintColor={colors.mainColor}
                refreshing={persnaolLoading}
                onRefresh={refreshSreen}
              />
            }
          >
            {persnaolLoading || persnaolFetching ? (
              <View style={{ flex: 1, marginTop: 16 }}>{renderSkeletons(1)}</View>
            ) : personalData?.length > 0 ? (
              <Animated.View
                entering={FadeInDown.delay(200).duration(600).springify().damping(12)}
              >
                <DeliveryItem
                  style={{ marginTop: 16 }}
                  name={`${sellerName} - ${t('delivery.direct_delivery')}`}
                  icon={
                    <Image
                      style={styles.img}
                      source={
                        profilePath
                          ? { uri: `${Config.BASE_URL}/${profilePath}` }
                          : userProfile
                      }
                    />
                  }
                  isActive={personalData[0]?.isActive}
                  onPress={() =>
                    navigation.navigate('DeliveryPersonalMutation', {
                      deliveryId: personalData[0]?.id,
                    })
                  }
                />
              </Animated.View>
            ) : (
              <EmptyPersonal onAction={openDialog} />
            )}
          </ScrollView>
        </View>
      </View>
      <ConfirmationDialog
        title={t('delivery.personal_delivery')}
        text={t('delivery.activating_personal_delivery')}
        btnConfirmTxt={t('delivery.configure_my_info')}
        bottomSheetRef={bottomSheetRef}
        onClose={closeDialog}
        onConfirm={() => navigation.navigate('DeliveryPersonalMutation')}
      />
    </View>
  )
}
