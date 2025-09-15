/* eslint-disable react/prop-types */
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { View } from 'react-native'
import HeaderSection from './components/HeaderSection'
import UserCustomerScreenPresenter from './CustomerScreen.presenter'
import CustomersList from './components/CustomersList'
import { ActivityIndicator } from 'react-native-paper'
import colors from '@config/colors'
import styles from './style'
import { SortBottomSheet } from './components/SortBottomSheet'
import { FilterBottomSheet } from './components/FilterBottomSheet'
type CustomerScreenProps = {
  navigation: NavigationProp<ParamListBase>
}
const CustomerScreen: React.FC<CustomerScreenProps> = ({ navigation }) => {
  const {
    customers,
    customersIsLoading,
    handleSearch,
    IncrementPage,
    filterBottomSheetRef,
    sortBottomSheetRef,
    checked,
    sortSnapPoints,
    filterSnapPoints,
    wilayasData,
    handleChange,
    filterData,
    resetFilter,
    handleFilter,
    handleCheckedSortValue,
    handleConfirmeSort,
    searchText,
  } = UserCustomerScreenPresenter()
  if (customersIsLoading) {
    return <ActivityIndicator style={{ flex: 1 }} size={40} color={colors.primary} />
  }
  if (!customersIsLoading && customers?.length === 0 && customers?.length > 0) {
    return <ActivityIndicator style={{ flex: 1 }} size={40} color={colors.primary} />
  }
  return (
    <>
      <View style={styles.containerView}>
        <HeaderSection
          searchText={searchText}
          filterBottomSheetRef={filterBottomSheetRef}
          onChangeSearch={handleSearch}
          sortBottomSheetRef={sortBottomSheetRef}
        />
        <CustomersList
          data={customers}
          isLoading={customersIsLoading}
          loadMoreData={IncrementPage}
        />
        <SortBottomSheet
          snapPoints={sortSnapPoints}
          bottomSheetRef={sortBottomSheetRef}
          checked={checked}
          setChecked={handleCheckedSortValue}
          handleConfirmeSort={handleConfirmeSort}
        />
      </View>
      <FilterBottomSheet
        resetFilter={resetFilter}
        customerData={customers}
        handleChange={handleChange}
        filterData={filterData}
        wilayaData={wilayasData}
        bottomSheetRef={filterBottomSheetRef}
        snapPoints={filterSnapPoints}
        loadMoreData={IncrementPage}
        handleFilter={handleFilter}
      />
    </>
  )
}

export default CustomerScreen
