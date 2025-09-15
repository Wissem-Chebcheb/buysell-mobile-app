import colors from '@config/colors'
import fonts from '@config/fonts'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  WelcomeScreen: {
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignContent: 'center',
    paddingTop: 50,
    backgroundColor: colors.backgroundColor,
  },

  WelcomeContainer: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    justifyContent: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 0,
    marginHorizontal: 70,
    textAlign: 'center',
    color: colors.dark,
    alignSelf: 'center',
  },
  controlsContainer: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    paddingVertical: 50,
    paddingHorizontal: '7%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#808080',
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  inputWrapper: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#808080',
  },
  input: {
    fontSize: 18,
    paddingVertical: 8,
  },
  countryCode: {
    fontSize: 18,
    marginRight: 10,
  },

  connectButton: {
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.mainColor,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  connectButtonText: {
    fontFamily: 'Inter-Regular',
    fontWeight: '500',
    fontSize: 16,
    color: colors.backgroundColor,
  },
  buttonSocialMedia: {
    // Define your button styles here

    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1,
    borderColor: colors.dividerColor,
    borderStyle: 'solid',
    gap: 25,
    paddingLeft: 24,
  },
  buttonSocialMediaGoogle: {
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1,
    borderColor: colors.dividerColor,
    borderStyle: 'solid',
    gap: 30,
    paddingLeft: 24,
  },
  buttonSocialMediaText: {
    //TODO add this color to the color palette
    color: colors.drak,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginLeft: '10%',
    fontFamily: fonts.Inter_Regular,
    fontWeight: '400',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  divider: {
    flex: 1,
    height: 2,
    backgroundColor: colors.inputPlaceHolder,
  },
  orText: {
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 17,
    color: '#5E5E5F',
  },

  emailInputContainer: {
    width: '100%',
    height: 52,
    paddingLeft: 15,
    justifyContent: 'center',
  },
  emailInput: {
    fontSize: 14,
    fontWeight: '400',
    paddingLeft: 10,
    fontFamily: 'Inter-Regular',
  },
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    height: '100%',
    width: '100%',
  },
  titleContainer: {
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
})
