import { StyleSheet } from 'react-native'

export const categoryStyles = (isGrid: boolean) =>
  StyleSheet.create({
    mainContainer: {
      paddingTop: 10,
      flex: 1,
    },
    switcherButton: {
      padding: 7,
      borderColor: '#ECECEC',
      borderWidth: 1,
      borderRadius: 8,
    },
    container: {
      flexGrow: 1,
      gap: 10,
      flexWrap: 'wrap',
      flexDirection: isGrid ? 'row' : 'column',
    },
    contentHeader: {
      flex: 1,
      paddingHorizontal: 8,
      height: '100%',
      width: '100%',
    },
    content: {
      flex: 1,
      width: '100%',
      flexDirection: isGrid ? 'row' : 'column',
      flexWrap: 'wrap',
      gap: 10,
      paddingBottom: 10,
    },
    cardWrapper: {
      maxWidth: '48%',
    },
    firstPart: {
      flex: 1,
      height: '100%',
    },
    secondPart: {
      flex: 3,
      gap: 10,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
    },
    mainContent: {
      flex: 1,
      flexDirection: 'row',
      paddingTop: 20,
    },
    contentBar: {
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      gap: 5,
      paddingRight: 16,
      paddingLeft: 5,
    },
  })
