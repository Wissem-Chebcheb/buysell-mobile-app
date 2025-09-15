import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  bottomSheetMain: {
    flex: 1,
    gap: 20,
    width: '100%',
    justifyContent: 'space-between',
  },
  bottomSheetContent: {
    justifyContent: 'space-between',
    paddingHorizontal: 23,
    marginBottom: 10,
    width: '100%',
    gap: 10,
  },
  divider: {
    height: 1,
    backgroundColor: colors.tagBorders,
  },
  imgContainer: {
    marginBottom: 10,
    gap: 5,
    width: 304,
  },
  contentImg: {
    width: 'auto',
    height: 280,
    borderRadius: 8,
  },
  listContent: {
    gap: 20,
  },
  gap20: {
    gap: 20,
    alignItems: 'center',
    paddingHorizontal: 60,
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
  dropdownCustomButtonTextStyle: {
    textAlign: 'left',
    color: colors.goodBlack,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: fonts.Inter_Medium,
  },
})
