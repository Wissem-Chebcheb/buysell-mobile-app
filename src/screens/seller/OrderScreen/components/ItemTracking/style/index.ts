import { hp, wp } from '@utils/constants'
import i18next from 'i18next'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  stepContainer: {
    alignItems: 'center',
  },
  stepIndicator: {
    width: 50,
    alignItems: 'center',
    position: 'absolute',
    top: 12.5,
    left: -50,
    zIndex: 99,
  },
  trackingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  currentStepIndicator: {
    height: 25,
    borderRadius: 50,
    width: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  parcelContent: {
    backgroundColor: 'white',
    width: '90%',
    height: '100%',
    borderRadius: 10,
    padding: 10,
  },
  headerStyle: { flexDirection: 'row', alignItems: 'center' },
  trackingSection: {
    height: hp(25),
    flexDirection: 'column',
    padding: 10,
    gap: hp(2),
  },
  detailRow: {
    flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
  },
  productContent: {
    flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
    justifyContent: 'flex-start',
    gap: wp(2),
  },
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#F0F0F0',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
  },
})
