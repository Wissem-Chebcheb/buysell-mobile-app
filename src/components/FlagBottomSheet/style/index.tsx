import colors from '@config/colors'
import fonts from '@config/fonts'
import i18next from 'i18next'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  containerView: {
    paddingTop: 10,
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.white,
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
    height: 75,
    justifyContent: 'space-between',
  },
  filterView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 10,
  },
  viewList: {
    flex: 1,
    width: '100%',
  },
  rowList: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: 72,
    elevation: 0.2,
    borderBottomColor: colors.disabled,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  cellList: {
    width: '30%',
  },
  radioGroup: {
    marginVertical: 10,
    flexDirection: 'column',
    gap: 0,
  },
  radioItem: {
    flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
    alignItems: 'center',
  },
  sortContent: {
    width: '90%',
    marginHorizontal: '5%',
    justifyContent: 'center',
  },
  dropdownCustomButtonStyle: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '100%',
    height: 45,
    maxHeight: 45,
  },
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.inputPlaceHolder,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    fontFamily: fonts.Inter_Regular,
  },
  btnsSection: {
    gap: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterContent: {
    flexDirection: 'column',
    gap: 15,
    marginHorizontal: 20,
    marginVertical: 10,
  },
})
