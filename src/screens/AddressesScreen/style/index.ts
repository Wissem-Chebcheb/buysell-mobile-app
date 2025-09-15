import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  container: {
    display: 'flex',
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: '100%',
    paddingTop: 30,
    paddingBottom: 20,
  },
  noticeContainer: {
    marginTop: 20,
    padding: 10,
    alignItems: 'center',
    width: '100%',
  },
  noticeTextContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 5,
    padding: 8,
    width: '90%',
    backgroundColor: 'rgba(255, 137, 0, 0.12)',
    marginBottom: 10,
    borderRadius: 10,
  },
  noticeText: {
    width: '90%',
    fontSize: 12,
    color: colors.goodBlack, // A nice red/orange color for the notice
    marginBottom: 1,
    textAlign: 'center',
  },
  addButton: {
    padding: 12,
    width: '90%',
    borderColor: colors.primary, // Green background for the button
    borderWidth: 1,
    borderRadius: 10,
  },
  addButtonDisabled: {
    padding: 12,
    width: '90%',
    borderColor: colors.inputPlaceHolder, // Green background for the button
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  addButtonText: {
    color: colors.primary, // Green text for the button
  },
  addButtonTextDisabled: {
    color: colors.gray, // Green text for the button
  },
})
