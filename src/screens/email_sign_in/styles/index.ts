import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  EmailSignInScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignContent: 'center',
    paddingTop: 50,
    gap: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 0,
    marginHorizontal: 50,
    textAlign: 'center',
    color: colors.dark,
    alignSelf: 'center',
  },

  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
    display: 'flex',
    gap: -3,
  },

  contentDialog: {
    textAlign: 'center',
  },

  contentEmail: {
    fontWeight: 'bold',
    textAlign: 'center',
  },

  button: {
    width: '85%',
    alignSelf: 'center',
    backgroundColor: colors.mainColor,
    marginTop: 10,
    padding: 10,
    marginBottom: 10,
  },

  resendEmail: {
    color: colors.mainColor,
    textAlign: 'center',
    textDecorationLine: 'underline',
    textDecorationColor: colors.mainColor,
    textDecorationStyle: 'solid',
    marginBottom: 10,
  },
})
