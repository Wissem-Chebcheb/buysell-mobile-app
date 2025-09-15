import MainHeader from '@components/MainHeader'
import colors from '@config/colors'
import { ArrowLeft } from 'lucide-react-native'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import styles from './style'
import { t } from 'i18next'
import { exit } from '@utils/general'

const SearchHeader = ({
  bottomSheetRef,
  navigation,
  detailProduct,
  onNavigation,
}: {
  bottomSheetRef: any
  navigation: any
  detailProduct?: boolean
  onNavigation?: () => void
}) => {
  const [activeTag, setActiveTag] = useState<string>('')
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={{ marginBottom: 15 }}
        onPress={() => {
          detailProduct && onNavigation ? onNavigation() : exit(navigation)
        }}
      >
        <ArrowLeft size={22} color={colors.drak} />
      </TouchableOpacity>
      <MainHeader
        bottomSheetRef={bottomSheetRef}
        activeTag={activeTag}
        setActiveTag={setActiveTag}
        includeTags={false}
        navigation={navigation}
        includeIcons={false}
        searchText={t('common.searchText')}
      />
      <View />
    </View>
  )
}

export default SearchHeader
