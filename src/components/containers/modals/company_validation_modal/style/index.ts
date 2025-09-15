import { StyleSheet } from 'react-native'
import Colors from '@colors'

export default StyleSheet.create({
  CompanyValidationModal: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 30,
  },
  headerTitle: {
    color: Colors.fontColor,
    fontSize: 35,
    // fontFamily: font.PublicSans_700Bold,
    alignSelf: 'center',
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 10,
    alignSelf: 'stretch',
  },
})
