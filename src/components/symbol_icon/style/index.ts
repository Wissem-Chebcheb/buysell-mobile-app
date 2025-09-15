import { StyleSheet } from 'react-native'
import Colors from '@colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  SymbolIcon: {
    display: 'flex',
    borderRadius: 100,
    height: 24,
    width: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.inputPlaceHolder,
    borderStyle: 'solid',
  },
  textStyle: {
    color: Colors.inputPlaceHolder,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.Inter_SemiBold,
  },
})
