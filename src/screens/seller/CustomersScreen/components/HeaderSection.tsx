/* eslint-disable react/prop-types */

import { View } from 'react-native'
import styles from '../style'
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { ArrowUpDown, Filter, Search } from 'lucide-react-native'
import { t } from 'i18next'
import ActionTouchable from '@components/ActionTouchable'
import BottomSheet from '@gorhom/bottom-sheet'

interface HeaderProps {
  onChangeSearch: (text: string) => void
  filterBottomSheetRef: React.RefObject<BottomSheet> | null
  sortBottomSheetRef: React.RefObject<BottomSheet> | null
  searchText: string
}
const HeaderSection: React.FC<HeaderProps> = ({
  onChangeSearch,
  sortBottomSheetRef,
  filterBottomSheetRef,
  searchText,
}) => {
  return (
    <View style={styles.headerSection}>
      <AppTextInput
        containerStyle={{
          backgroundColor: colors.white,
          flex: 1,
          height: 60,
        }}
        value={searchText}
        inputStyle={{ width: '50%', fontSize: 12 }}
        icon={<Search size={20} color={colors.disabled} />}
        onChangeText={onChangeSearch}
        inputProps={{
          placeholder: t('seller_customers.search_customer'),
        }}
      />

      <View style={styles.filterView}>
        <ActionTouchable
          title={t('seller_offers.sort')}
          onPress={() => sortBottomSheetRef?.current?.snapToIndex(0)}
          icon={<ArrowUpDown size={16} color={colors.purpleColor} />}
        />
        <ActionTouchable
          title={t('seller_offers.filter')}
          icon={<Filter size={16} color={colors.purpleColor} />}
          onPress={() => filterBottomSheetRef?.current?.snapToIndex(0)}
        />
      </View>
    </View>
  )
}
export default HeaderSection
