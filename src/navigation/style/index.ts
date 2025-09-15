import { StyleSheet, Platform } from 'react-native'
import colors from '@config/colors'

export const styles = StyleSheet.create({
  tabBar: {
    paddingVertical: Platform.OS == 'ios' ? '2%' : '2%',
    paddingHorizontal: 8,
    alignContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderTopColor: colors.white,
    backgroundColor: colors.white,
    height: '9%',
    ...Platform.select({
      ios: {
        position: 'relative',
        top: '2%',
      },
      android: {},
    }),
  },
  tabBarLabel: {
    paddingTop: Platform.OS == 'ios' ? '0%' : '0%',
    paddingBottom: Platform.OS == 'ios' ? '0%' : '15%',
    fontSize: 9,
    lineHeight: 16,
    fontFamily: 'Inter-Regular',
  },
})
