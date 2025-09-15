import colors from '@config/colors'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  TipFooter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    flex: 1,
  },
  tipText: {
    color: colors.drak,
    fontSize: 12,
    maxWidth: '100%',
    lineHeight: 20,
    fontWeight: '400',
  },
  actionText: {
    flexShrink: 1,
    color: colors.primary,
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '400',
    textDecorationLine: 'underline',
    textDecorationColor: colors.primary,
    textDecorationStyle: 'solid',

    // fontFamily: font.PublicSans_600SemiBold,
  },
})
