import colors from '@config/colors'
import { StyleSheet } from 'react-native'

const createDefaultStylesModal = () =>
  StyleSheet.create({
    modal: {
      backgroundColor: 'white',
      margin: 20,
      borderRadius: 20,
      padding: 20,
      maxHeight: '90%',
      zIndex: 155555,
    },
    container: {
      paddingBottom: 20,
    },
    iconContainer: {
      alignSelf: 'center',
      marginBottom: 10,
    },
    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      marginBottom: 4,
      color: colors.goodBlack,
    },
    description: {
      textAlign: 'center',
      color: '#555',
      marginBottom: 20,
    },

    input: {
      marginBottom: 12,
    },
    submitted: {
      alignItems: 'center',
      marginVertical: 20,
    },
    success: {
      color: 'green',
      fontWeight: '600',
      fontSize: 16,
      marginTop: 10,
    },
    successText: {
      color: 'green',
      fontSize: 13,
      marginTop: 4,
      textAlign: 'center',
    },
    otherContact: {
      marginTop: 24,
      alignItems: 'center',
    },
    otherContactLabel: {
      fontSize: 12,
      color: '#555',
      marginBottom: 6,
    },
    contactButtons: {
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
    },
    contactText: {
      fontSize: 14,
      color: '#2563eb',
      marginVertical: 4,
    },
    footer: {
      textAlign: 'center',
      fontSize: 11,
      color: '#aaa',
      marginTop: 30,
    },
  })

export default createDefaultStylesModal
