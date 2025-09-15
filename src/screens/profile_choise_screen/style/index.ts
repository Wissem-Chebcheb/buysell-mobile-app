import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  ProfileChoiceScreen: {
    display: 'flex',
    flexGrow: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 30,
    width: '100%',
    gap: 30,
  },
  cardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 20,
    alignSelf: 'stretch',
    // height: '100%',
    flex: 1,
  },
})
