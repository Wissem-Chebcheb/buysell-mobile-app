import { StyleSheet, Platform } from 'react-native'
import colors from '@config/colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  searchInputContainer: {
    width: '100%',
    height: 42,
    borderRadius: 20,
    paddingHorizontal: 15,
    backgroundColor: colors.backgroundColor,
    borderWidth: 0,
  },
  searchInput: {
    fontSize: Platform.OS === 'ios' ? 16 : 12,
    lineHeight: 20,
    fontWeight: '400',
    color: colors.headerText,
    fontFamily: fonts.Inter_Regular,
  },
  HeaderContainer: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    zIndex: 9999,
    marginBottom: 20,
  },
  Badge: {
    paddingHorizontal: 10,
    height: 41,
    borderRadius: 20,
    gap: 8,
    flexDirection: 'row',
    borderColor: colors.tagBorders,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  BadgeActive: {
    paddingHorizontal: 10,
    height: 41,
    borderRadius: 20,
    gap: 8,
    flexDirection: 'row',
    borderColor: 'gray',
    borderWidth: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  HeaderBar: {
    width: '100%',
    height: 40,
    gap: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 9999,
  },
  HeaderBadges: {
    width: '100%',
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  HeaderIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  searchBarContainer: { flex: 1 },
  notificationContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  errorText: {
    color: colors.notificationColor,
  },

  itemText: {
    padding: 12,
    fontSize: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.tagBorders,
    color: colors.black,
  },

  autocompleteContainer: {
    borderWidth: 0,
    width: '100%',
    zIndex: 9999,
  },
  listContainer: {
    width: '100%',
    position: 'absolute',
    elevation: 9999,
    top: 39, // Adjust as necessary to align with your input field
    left: 0,
    right: 0,
    zIndex: 9999, // Ensure the list is rendered on top
  },
  searchIcon: {
    position: 'absolute',
    bottom: -10,
    right: 5,
  },
})
