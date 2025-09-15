import { StyleSheet } from 'react-native'
import colors from '@colors'

export default StyleSheet.create({
  SuccessfulEnterpriseRegistrationScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingBottom: 30,
    width: '100%',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 0,
    marginHorizontal: 30,
    textAlign: 'center',
    color: colors.dark,
    alignSelf: 'center',
  },
  nextButton: {
    backgroundColor: colors.mainColor,
    width: '100%',
    alignSelf: 'flex-end',
  },
  nextButtonText: {
    color: colors.white,
  },
})
