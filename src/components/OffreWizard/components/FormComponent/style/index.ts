import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  formContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    gap: 15,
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
    fontWeight: '400',
    fontFamily: fonts.Inter_Regular,
    borderWidth: 0,
  },
  gap20: {
    gap: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 5,
    flexWrap: 'wrap',
  },
  removeIcon: {
    position: 'absolute',
    top: -10,
    right: -7,
    backgroundColor: colors.notificationColor,
    borderRadius: 50,
    padding: 2,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outlineButton: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.primary,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.primary,
    fontFamily: 'Inter-Bold',
  },
})
