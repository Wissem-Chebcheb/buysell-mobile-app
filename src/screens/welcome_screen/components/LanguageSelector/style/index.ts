import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  dropdownButtonStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 8,
    width: '100%',
    height: '100%',
    paddingVertical: 1,
  },

  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 16,
    color: colors.drak,
  },
  dropdownButtonArrowStyle: {
    fontSize: 18,
    color: colors.drak,
  },
  dropdownItemStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  selectedItemStyle: {
    backgroundColor: '#D2D9DF',
  },

  dropdownItemTxtStyle: {
    fontSize: 16,
    color: colors.drak,
  },
  dropdownMenuStyle: {
    backgroundColor: colors.white,
    borderRadius: 8,
  },
})
