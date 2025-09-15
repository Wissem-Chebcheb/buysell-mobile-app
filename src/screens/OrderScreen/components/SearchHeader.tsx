/* eslint-disable react/prop-types */
import AppTextInput from '@components/basic/inputs/app_text_input'
import colors from '@config/colors'
import { Search } from 'lucide-react-native'
import styles from '../style'
import { t } from 'i18next'
type SearchHeaderProps = {
  handleChange: (value: string) => void
  searchText: string
}
const SearchHeader: React.FC<SearchHeaderProps> = ({ handleChange, searchText }) => {
  return (
    <AppTextInput
      icon={<Search size={20} color={colors.disabled} />}
      value={searchText}
      containerStyle={styles.searchInputContainer}
      inputStyle={styles.searchInput}
      inputProps={{
        placeholder: t('common.search'),
        placeholderTextColor: colors.disabled,
      }}
      onChangeText={handleChange}
    />
  )
}

export default SearchHeader
