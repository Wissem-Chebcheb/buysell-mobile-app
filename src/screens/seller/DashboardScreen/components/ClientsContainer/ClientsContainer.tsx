/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, ActivityIndicator, TouchableOpacity } from 'react-native'
import React from 'react'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import styles from '../../style'
import i18next, { t } from 'i18next'
import { DataTable } from 'react-native-paper'
import { renderRow } from '../../renders/renders'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { CustomerData } from '@Types/order.types'

const ClientsContainer = ({
  customers,
  customersIsLoading,
  navigation,
}: {
  customers: CustomerData[]
  customersIsLoading: boolean
  navigation: NavigationProp<ParamListBase>
}) => {
  return (
    <View style={{ backgroundColor: colors.backgroundColor, gap: 1 }}>
      <View
        style={{
          flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
          justifyContent: 'space-between',
          backgroundColor: colors.white,
          padding: 16,
        }}
      >
        <Body.B16 text={t('dashboard.clients')} fontWeight={'Bold'} />
        {customers?.length > 0 && (
          <TouchableOpacity onPress={() => navigation.navigate('Customers')}>
            <Body.B12
              text={t('common.see_all')}
              color={colors.purpleColor}
              fontWeight={'Bold'}
            />
          </TouchableOpacity>
        )}
      </View>
      <DataTable style={styles.container}>
        <DataTable.Header style={styles.tableHeader}>
          <DataTable.Title>
            <Body.B13 text={t('common.Client')} color={colors.disabled} />
          </DataTable.Title>
          <DataTable.Title>
            <Body.B13 text={t('dashboard.number_sold')} color={colors.disabled} />
          </DataTable.Title>
          <DataTable.Title>
            <Body.B13 text={t('dashboard.total_of_sold')} color={colors.disabled} />
          </DataTable.Title>
        </DataTable.Header>
        {renderContent({ customers, customersIsLoading })}
      </DataTable>
    </View>
  )
}
function renderContent({
  customers,
  customersIsLoading,
}: {
  customers: CustomerData[]
  customersIsLoading: boolean
}) {
  if (customersIsLoading) {
    return (
      <View style={{ minHeight: 100, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    )
  }
  if (customers?.length === 0) {
    return (
      <View
        style={{
          backgroundColor: colors.white,
          minHeight: 50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* <Body.B12
          text={t('dashboard.no_clients')}
          color={colors.hot_red}
          fontWeight={'Bold'}
        /> */}
      </View>
    )
  } else {
    return customers?.map(renderRow)
  }
}
export default ClientsContainer
