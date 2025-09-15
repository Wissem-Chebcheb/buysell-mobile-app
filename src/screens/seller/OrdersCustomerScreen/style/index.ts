import colors from '@config/colors'
import i18next from 'i18next'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  sectionLoading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    width: '100%',
    backgroundColor: colors.backgroundColor,
  },
  bottomSection: {
    backgroundColor: colors.white,
    paddingVertical: 10,
    width: '100%',
    flexDirection: 'column',
    gap: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerAction: {
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnClear: {},
  btnReject: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.notificationColor,
  },
  btnPrimary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.mainColor,
  },
  selectAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  orderContent: {
    flexDirection: 'row',
    width: '100%',
  },
  headerSection: {
    flexDirection: i18next.language === 'ar' ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  rejectSection: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 15,
  },
  bottomButtons: {
    flexDirection: 'column',
    gap: 10,
    width: '100%',
  },
})
