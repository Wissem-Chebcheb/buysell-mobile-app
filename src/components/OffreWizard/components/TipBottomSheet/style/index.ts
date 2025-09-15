import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import { wp } from '@utils/constants'

export default StyleSheet.create({
  bottomSheetMain: {
    gap: 10,
    width: '100%',
  },
  bottomSheetContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginBottom: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.tagBorders,
  },
  imgContainer: {
    marginBottom: 10,
    gap: 5,
    width: wp(75),
  },
  contentImg: {
    width: 'auto',
    height: 280,
    borderRadius: 8,
  },
  listContent: {
    gap: 15,
  },
  gap20: {
    gap: 20,
  },
  outlineButton: {
    borderRadius: 12,
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
    height: 48,
  },
  outlineButtonText: {
    color: colors.primary,
  },
})
