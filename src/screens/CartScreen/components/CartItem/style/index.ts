import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 8,
    borderColor: colors.tagBorders,
    borderWidth: 1,
    gap: 15,
  },
  buttonText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: colors.drak,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderColor: colors.tagBorders,
    borderWidth: 1,
    borderRadius: 6,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  descriptionText: {
    color: colors.drak,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    lineHeight: 20,
  },
  titleText: {
    color: '#2C2C2C',
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    lineHeight: 20,
  },
  contentContainer: {
    flex: 1,
    columnGap: 7,
    rowGap: 2,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  img: {
    height: 80,
    aspectRatio: 1,
    borderRadius: 6,
  },
  infoContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
  titleContainer: {
    flexDirection: 'row',
    columnGap: 2,
    flexWrap: 'wrap',
  },
  priceContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 5,
  },
})
