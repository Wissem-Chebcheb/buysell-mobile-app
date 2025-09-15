import React from 'react'
import { RefreshControl, ScrollView, TouchableOpacity, View } from 'react-native'
import { NavigationProp, RouteProp } from '@react-navigation/native'
import { ActivityIndicator, DataTable } from 'react-native-paper'
import { SellerStackParamList } from '@Types/global.types'
import { useDeliveryPricingScreenpresenter } from './DeliveryPricingScreen.presenter'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import { Download } from 'lucide-react-native'
import { t } from 'i18next'
import styles from './style'

type DeliveryPricingScreenNavigationProp = NavigationProp<
  SellerStackParamList,
  'DeliveryPricing'
>
type DeliveryPricingScreenRouteProp = RouteProp<SellerStackParamList, 'DeliveryPricing'>
type Props = {
  navigation: DeliveryPricingScreenNavigationProp
  route: DeliveryPricingScreenRouteProp
}
type DeliveryPricingScreenType = Readonly<Props>

export default function DeliveryPricingScreen({
  navigation,
  route,
}: DeliveryPricingScreenType) {
  const { companyId, sellerId } = route.params
  const { data, isLoading, isFetching, refetch } = useDeliveryPricingScreenpresenter({
    navigation,
    companyId,
    sellerId,
  })
  if (isLoading || isFetching) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Body.B16 text={''} fontWeight={'Bold'} />
          {data && (
            // TODO : remove display 'none' when pdf is ready
            <TouchableOpacity
              style={{ display: 'none', flexDirection: 'row', gap: 5, alignItems: 'center' }}
              onPress={() => {}}
            >
              <Body.B14
                text={t('delivery.download_pdf')}
                color={colors.purpleColor}
                fontWeight={'Bold'}
              />
              <Download size={25} strokeWidth={1.5} color={colors.purpleColor} />
            </TouchableOpacity>
          )}
        </View>
        <View style={{ flex: 1, height: '100%', backgroundColor: colors.white }}>
          {data && (
            <DataTable style={{ flex: 1, borderTopColor: colors.disabled }}>
              <DataTable.Header style={{ paddingVertical: 5 }}>
                <DataTable.Title style={{ flex: 0.38 }}>
                  <Body.B13 text={t('common.wilaya')} color={colors.disabled} />
                </DataTable.Title>
                <DataTable.Title style={{ flex: 0.24 }}>
                  <Body.B13 text={t('delivery.home')} color={colors.disabled} />
                </DataTable.Title>
                <DataTable.Title style={{ flex: 0.24 }}>
                  <Body.B13 text={t('delivery.stopdesk')} color={colors.disabled} />
                </DataTable.Title>
                <DataTable.Title style={{ flex: 0.14 }}>
                  <Body.B13 text={t('ETA')} color={colors.disabled} />
                </DataTable.Title>
              </DataTable.Header>
              {/* ROWS */}
              <ScrollView
                style={{ flex: 1, height: '100%', width: '100%' }}
                refreshControl={
                  <RefreshControl
                    colors={[colors.mainColor]}
                    tintColor={colors.mainColor}
                    refreshing={isLoading}
                    onRefresh={refetch}
                  />
                }
              >
                {data.map((pricing, idx: number) => (
                  <DataTable.Row key={idx} style={{ flex: 1, paddingVertical: 20 }}>
                    <DataTable.Cell style={{ flex: 0.38 }}>
                      <Body.B14
                        text={pricing.wilayaArrivalName}
                        color={colors.goodBlack}
                        style={{ textTransform: 'capitalize', width: '100%' }}
                      />
                    </DataTable.Cell>
                    <DataTable.Cell style={{ flex: 0.24 }}>
                      <Body.B14
                        text={`${pricing.home} ${t('common.DA')}`}
                        color={colors.goodBlack}
                        style={{ textTransform: 'capitalize', width: '100%' }}
                      />
                    </DataTable.Cell>
                    <DataTable.Cell style={{ flex: 0.24 }}>
                      <Body.B14
                        text={`${pricing.stopdesk} ${t('common.DA')}`}
                        color={colors.goodBlack}
                        style={{ textTransform: 'capitalize', width: '100%' }}
                      />
                    </DataTable.Cell>
                    <DataTable.Cell style={{ flex: 0.15 }}>
                      <Body.B14
                        text={pricing?.eta ? `${pricing.eta} ${t('delivery.day')}` : '--'}
                        color={colors.goodBlack}
                        style={{ textTransform: 'capitalize', width: '100%' }}
                      />
                    </DataTable.Cell>
                  </DataTable.Row>
                ))}
              </ScrollView>
            </DataTable>
          )}
        </View>
      </View>
    </View>
  )
}
