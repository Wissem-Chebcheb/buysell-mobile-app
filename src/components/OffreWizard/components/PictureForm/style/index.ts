import { StyleSheet } from 'react-native'
import colors from '@config/colors'
import { DimHeight } from '@utils/constants'

export default StyleSheet.create({
  img: {
    flex: 1,
    width: '100%',
    height: 'auto',
    borderRadius: 8,
  },
  listContainer: {
    gap: 10,
    flex: 1,
  },
  addThumbImg: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    width: '90%',

    backgroundColor: colors.purpleColor,
    bottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 8,
  },
  thumbIndex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    alignItems: 'center',
    paddingHorizontal: 5,
    top: 5,
    width: '100%',
  },
  removeIconContainer: {
    backgroundColor: colors.white,
    borderRadius: 50,
    padding: 5,
  },
  thumbIconContainer: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 3,
    paddingHorizontal: 5,
    height: 25,
  },
  tipText: {
    flex: 1,
    color: colors.goodBlack,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  pictureFormContent: {
    flexDirection: 'column',
    gap: 15,
    justifyContent: 'space-between',
    flex: 1,
  },
  assetsContainer: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    zIndex: 20,
  },
  addPhotoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    height: 160,
    backgroundColor: colors.white,
    width: '48%',
    borderColor: colors.inputPlaceHolder,
    borderRadius: 8,
  },
  tipContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 137, 0, 0.09)',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    gap: 5,
  },
  photoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 160,
    backgroundColor: colors.white,
    width: '48%',
    borderColor: colors.inputPlaceHolder,
    borderRadius: 8,
  },

  pictureFormContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 20,
    minHeight: DimHeight * 0.6,
  },
  linkText: {
    color: colors.purpleColor,
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
  },
})
