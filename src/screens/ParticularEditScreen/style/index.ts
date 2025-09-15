import { StyleSheet } from 'react-native'
import colors from '@colors'

export default StyleSheet.create({
  EnterpriseRegistrationScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    justifyContent: 'space-between',
    position: 'relative',
    paddingBottom: 50,
  },
  progressBarContainer: {
    gap: 15,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 5,
    backgroundColor: colors.white,
    paddingHorizontal: 30,
    paddingVertical: 20,
    elevation: 2,
  },
  progressBarStyle: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9D9D9',
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 0,
    marginHorizontal: 30,
    textAlign: 'center',
    color: colors.dark,
    alignSelf: 'center',
    width: '100%',
  },
})
