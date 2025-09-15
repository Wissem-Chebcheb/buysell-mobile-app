import AppTextInput from '@components/basic/inputs/app_text_input'
import FilterNumber from '@components/FilterNumber'
import NotificationIcon from '@components/NotificationIcon'
import colors from '@config/colors'
import { useAlerts } from '@hooks/useAlerts'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import { AppDispatch, RootState } from '@services/redux/store'
import { HeaderProps } from '@Types/global.types'
import { t } from 'i18next'
import { Search, SlidersHorizontal } from 'lucide-react-native'
import React from 'react'
import { Controller } from 'react-hook-form'
import { TouchableOpacity, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { useMainHeaderPresenter } from './MainHeader.presenter'
import styles from './style'

const MainHeader: React.FC<HeaderProps> = ({
  includeTags = true,
  includeIcons = true,
  searchText = t('common.search'),
  navigation,
  bottomSheetRef,
  notificationFilter,
  handleAuth,
}) => {
  const { handleSubmit, onSubmit, control, validateSearch } = useMainHeaderPresenter({
    navigation,
  })
  const { messagesCount, notificationsCount, loggedin, isLoadingAlerts } = useAlerts()
  const filterData = useSelector((state: RootState) => state.filter)
  const dispatch = useDispatch<AppDispatch>()
  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderBar}>
        <View style={styles.searchBarContainer}>
          <Controller
            control={control}
            name="search"
            defaultValue=""
            rules={{ validate: validateSearch }}
            render={({ field: { onChange, onBlur } }) => (
              <>
                {/* <Autocomplete
                  data={suggestions}
                  style={{
                    backgroundColor: 'transparent',
                    color: 'black',
                    width: '75%',
                  }}
                  defaultValue={value}
                  onChangeText={(text) => {
                    onChange(text)
                  }}
                  flatListProps={{
                    scrollEnabled: false,
                    keyExtractor: (_, idx) => idx.toString(),
                    renderItem: ({ item }) => (
                      <TouchableOpacity onPress={() => handleSelectItem(item, onChange)}>
                        <Text style={styles.itemText}>{item}</Text>
                      </TouchableOpacity>
                    ),
                  }}
                  inputContainerStyle={styles.autocompleteContainer}
                  listContainerStyle={styles.listContainer}
                  renderTextInput={(props) => (
                  
                  )}
                /> */}
                <AppTextInput
                  icon={
                    <Search
                      onPress={handleSubmit(onSubmit)}
                      size={20}
                      color={colors.disabled}
                    />
                  }
                  value={filterData.query}
                  RightIcon={
                    <TouchableOpacity onPress={() => bottomSheetRef?.current?.snapToIndex(0)}>
                      {notificationFilter && notificationFilter !== '' && (
                        <FilterNumber value={notificationFilter} />
                      )}
                      <SlidersHorizontal size={20} color={colors.disabled} />
                    </TouchableOpacity>
                  }
                  containerStyle={styles.searchInputContainer}
                  inputStyle={styles.searchInput}
                  inputProps={{
                    placeholder: searchText,
                    placeholderTextColor: colors.disabled,
                    onBlur,
                  }}
                  onChangeText={(text) => {
                    dispatch(setFilterData({ query: text }))
                    onChange(text)
                  }}
                  onSubmitEditing={handleSubmit(onSubmit)}
                />
              </>
            )}
          />
        </View>
        {includeIcons && (
          <View style={styles.notificationContainer}>
            <NotificationIcon
              icon="message"
              count={messagesCount}
              loggedin={loggedin}
              isLoadingAlerts={isLoadingAlerts}
              onPress={() => {
                if (handleAuth?.()) {
                  navigation.navigate('Message')
                }
              }}
            />
            <NotificationIcon
              icon="bell"
              count={notificationsCount}
              loggedin={loggedin}
              isLoadingAlerts={isLoadingAlerts}
              onPress={() => {
                if (handleAuth?.()) {
                  navigation.navigate('Notification')
                }
              }}
            />
          </View>
        )}
      </View>
      {/* {includeTags && (
        <View style={styles.HeaderBadges}>
          <FlatList
            style={{ gap: 8 }}
            data={categoriesData}
            horizontal
            renderItem={({ item }) => (
              <TouchableOpacity
                style={item.code == activeTag ? styles.BadgeActive : styles.Badge}
                onPress={() =>
                  item.code == activeTag ? setActiveTag('') : setActiveTag(item.code)
                }
              >
                <Layers3
                  size={20}
                  color={activeTag === item.code ? colors.backgroundColor : colors.drak}
                />
                <Text
                  style={{
                    fontSize: 12,
                    lineHeight: 20,
                    fontFamily: 'Inter-Regular',
                    color: item.code === activeTag ? colors.backgroundColor : '#979797',
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ gap: 8 }}
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled
          />
        </View>
      )} */}
    </View>
  )
}

export default MainHeader
