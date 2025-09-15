import colors from '@config/colors'
import { wp } from '@utils/constants'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: wp(5),
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dividerColor,
  },
  loadingContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginRight: '25%',
  },
  iconContainer: {
    width: '15%',
  },
  textContainer: {
    flex: 1,
  },
})
