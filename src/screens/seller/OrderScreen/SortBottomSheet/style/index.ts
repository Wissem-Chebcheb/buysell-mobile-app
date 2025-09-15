import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  bottomSheetMain: {
    flex: 1,
    gap: 30,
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
})
