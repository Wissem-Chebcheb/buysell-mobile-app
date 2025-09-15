/* eslint-disable react/prop-types */
import { FlatList, View } from 'react-native'

import styles from '../style'
import Body from '@components/Text/Body'
import CustomerRow, { CustomerRowProps } from './CustomerRow'
import colors from '@config/colors'
import { WidthCellCustomerTable } from '@utils/constants'
import { ActivityIndicator } from 'react-native-paper'
import { CustomerData } from '@Types/order.types'
import { t } from 'i18next'
const HeaderTitles = () => [
  { id: 1, title: t('common.Client'), width: WidthCellCustomerTable.CLIENT },
  { id: 2, title: t('dashboard.number_sold'), width: WidthCellCustomerTable.ACHAT },
  { id: 3, title: t('dashboard.total_of_sold'), width: WidthCellCustomerTable.ACHAT },
]

const HeaderList = () => (
  <View style={styles.rowList}>
    {HeaderTitles().map((header) => (
      <View
        key={header.id}
        style={{ width: header.width, justifyContent: 'flex-start', padding: 0, flex: 1 }}
      >
        <Body.B14 color={colors.disabled} text={header.title} numberOfLines={1} />
      </View>
    ))}
  </View>
)

interface CustomersListProps {
  data: CustomerData[]
  isLoading: boolean
  loadMoreData: () => void
}
const CustomersList: React.FC<CustomersListProps> = ({ data, isLoading, loadMoreData }) => {
  const renderFooter = () => {
    if (!isLoading) return null
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View style={styles.viewList}>
      <HeaderList />
      <FlatList
        style={{ paddingBottom: 4, flex: 1 }}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.user_id}
        data={data}
        onEndReached={loadMoreData}
        ListFooterComponent={renderFooter}
        renderItem={({ item }: { item: CustomerData }) => <CustomerRow {...item} />}
      />
    </View>
  )
}

export default CustomersList
