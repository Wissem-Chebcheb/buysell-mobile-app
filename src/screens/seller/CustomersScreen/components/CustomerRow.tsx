/* eslint-disable react/prop-types */
import { View } from 'react-native'
import styles from '../style/index'
import Body from '@components/Text/Body'
import i18next from 'i18next'
import { formatPrice } from '@utils/format'
import colors from '@config/colors'
// "lastPurchase": "2024-10-09T10:28:09.440Z"
import { WidthCellCustomerTable } from '@utils/constants'
export interface CustomerRowProps {
  user_id: string
  fullname: string
  wilaya_name: string
  wilaya_name_ar: string
  numberOfPurchaseItem: string
  totalSpent: string
  lastDatePurchase: string
}
const CustomerRow: React.FC<CustomerRowProps> = ({
  fullname,
  lastDatePurchase,
  numberOfPurchaseItem,
  totalSpent,
  user_id,
  wilaya_name,
  wilaya_name_ar,
}) => {
  const wilaya = i18next.language === 'ar' ? wilaya_name_ar : wilaya_name
  const article =
    +numberOfPurchaseItem > 1
      ? `${numberOfPurchaseItem} Articles`
      : `${numberOfPurchaseItem} Article`
  return (
    <View style={styles.rowList}>
      <View style={{ width: WidthCellCustomerTable.CLIENT }}>
        <Body.B14 color={colors.goodBlack} text={fullname} />
        <Body.B12 color={colors.disabled} text={wilaya} />
      </View>
      <Body.B14
        style={{ width: WidthCellCustomerTable.ACHAT }}
        color={colors.goodBlack}
        text={article}
      />
      <Body.B14
        style={{ width: WidthCellCustomerTable.ACHAT }}
        color={colors.goodBlack}
        text={`${formatPrice(+totalSpent)} DA`}
      />
    </View>
  )
}

export default CustomerRow
