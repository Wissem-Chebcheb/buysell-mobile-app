import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  dashboardContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    gap: 15,
  },
  resultCard: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
  },
  notificationContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  centerSingleItem: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: colors.white,
  },
  tableHeader: {
    paddingVertical: 5,
  },
  row: {
    paddingVertical: 12,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  actionCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
  },
  flex1: {
    flex: 1,
  },
  gap10: {
    gap: 10,
  },
  statsContainer: {
    paddingHorizontal: 16,
    gap: 20,
    paddingTop: 15,
  },
})
