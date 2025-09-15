import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  btmSheetContainer: {
    width: '100%',
    flex: 1,
    gap: 15,
    padding: 20,
  },

  dropdownCustomButtonStyle: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '100%',
    height: 55,
    maxHeight: 55,
  },
  dropdownMultiSelectCustomButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    width: '100%',
  },
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.goodBlack,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Inter_Medium,
  },
  BoxContent: {
    flexDirection: 'column',
    gap: 20,
    width: '100%',
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btnsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})
