import { StyleSheet } from 'react-native'
import colors from '@colors'

const radioStyle = (status: string) =>
  StyleSheet.create({
    RadioIconButton: {
      flex: 1,
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: status == 'checked' ? colors.primary : colors.dividerColor,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 5,
    },
    label: {
      fontSize: 14,
      color: status == 'checked' ? colors.primary : colors.inputPlaceHolder,
      fontFamily: 'Inter-Regular',
    },
    iconText: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
  })

export default radioStyle
