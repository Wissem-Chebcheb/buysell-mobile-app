import { StyleSheet } from 'react-native'
import Colors from '@colors'
import fonts from '@config/fonts'

export default StyleSheet.create({
  CardOption: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingVertical: 18,
    flex: 1,
  },
  CardOptionContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },

  CardTitle: {
    fontSize: 24,
    fontWeight: '600',
    fontFamily: fonts.Inter_SemiBold,
  },
  CardDescription: {
    paddingHorizontal: 10,
  },
})
