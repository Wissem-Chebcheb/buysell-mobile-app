import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  container: {
    flexDirection: 'column',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    gap: 25,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  priceContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 10,
  },
  Button: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.primary,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.primary,
    fontFamily: 'Inter-Bold',
  },
  disabledButton: {
    color: colors.white,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.disabled,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.disabled,
    fontFamily: 'Inter-Bold',
  },
  interactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  imgContainer: {
    borderWidth: 1,
    borderColor: colors.tagBorders,
    borderRadius: 50,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 3,
  },
})
