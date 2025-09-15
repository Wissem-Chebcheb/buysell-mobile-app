import { StyleSheet } from 'react-native'
import colors from '@config/colors'

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    marginTop: 10,
    padding: 15,
    width: '100%',
    alignSelf: 'center',
    elevation: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  containerSelected: {
    borderColor: colors.primary,
  },
  containerFromCart: {
    height: '20%',
    padding: 10,
    width: '100%',
  },
  radioButtonContainer: {
    marginRight: 15,
    height: 22,
    width: 22,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonContainerSelected: {
    borderColor: colors.primary,
  },
  radioButtonSelected: {
    height: 13,
    width: 13,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  infoContainer: {
    flex: 1,
    gap: 4,
  },
  infoContainerFromCart: {
    flex: 1,
    flexDirection: 'row',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.goodBlack,
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: colors.goodBlack,
    marginBottom: 2,
    fontWeight: '300',
    width: '40%',
  },
  phoneNumber: {
    fontSize: 14,
    color: colors.goodBlack,
    fontWeight: '300',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    gap: 25,
  },
  iconButton: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    height: 10,
    width: 10,
  },
})
