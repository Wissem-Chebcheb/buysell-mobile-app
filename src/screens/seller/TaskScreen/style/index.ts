import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainContainer: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: colors.backgroundColor,
    gap: 1.5,
  },
  emptyContainer: {
    flex: 1,
    height: 400,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyList: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  headerSection: {
    flexDirection: 'row',
    width: '100%',
    marginHorizontal: '5%',
    backgroundColor: colors.backgroundColor,
    paddingHorizontal: '8%',
    paddingVertical: '5%',
    alignItems: 'center',
    columnGap: 20,
    justifyContent: 'space-between',
  },
  filterView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 10,
  },
  radioGroup: {
    marginVertical: 8,
    flexDirection: 'column',
    gap: 2,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortContent: {
    flex: 1,
    width: '90%',
    marginHorizontal: '5%',
  },
  buttonContainer: {
    width: '100%',
    gap: 10,
    marginTop: 10,
  },
  primaryButton: {
    borderRadius: 12,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  outlineButton: {
    borderRadius: 12,
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  outlineButtonText: {
    color: colors.primary,
  },
})
