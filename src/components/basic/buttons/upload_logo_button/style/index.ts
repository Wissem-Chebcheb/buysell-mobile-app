import { StyleSheet } from 'react-native'
import colors from '@colors'

export default StyleSheet.create({
  UploadLogoButton: {
    height: 120,
    width: 120,
    backgroundColor: colors.white,
    borderRadius: 100,
    alignSelf: 'center',
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: colors.inputPlaceHolder,
  },
  UploadLogoContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    padding: 10,
    paddingTop: 20,
  },

  UploadLogoText: {
    color: colors.inputPlaceHolder,
    fontSize: 12,
    fontWeight: '300',
    textTransform: 'uppercase',
  },

  UploadedLogo: {
    height: 120,
    width: 120,
    borderRadius: 100,
    alignSelf: 'center',
  },
})
