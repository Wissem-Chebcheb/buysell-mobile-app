import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  itemsContainer: {
    paddingTop: 10,
    gap: 1,
  },

  item: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
  },
  buttonsContainer: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'flex-end',
    padding: 16,
    gap: 20,
  },
  removeButton: {
    borderColor: colors.notificationColor,
    borderWidth: 1,
    padding: 15,
  },
  removeButtonText: {
    color: colors.notificationColor,
  },

  editButton: {
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 15,
  },
  editButtonText: {
    color: colors.primary,
  },
  p10: {
    paddingBottom: 1,
  },
  birthDateButton: {
    maxHeight: 55,
    height: 55,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1.5,
    borderColor: colors.dividerColor,
    borderStyle: 'solid',
    gap: 15,
    paddingHorizontal: 12,
  },
  birthDateButtonText: {
    color: colors.inputPlaceHolder,
    fontSize: 14,
    fontFamily: fonts.Inter_Medium,
    fontWeight: '500',
  },
  genderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    gap: 30,
  },
})
