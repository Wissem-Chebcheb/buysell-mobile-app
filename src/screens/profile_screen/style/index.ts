import { StyleSheet } from 'react-native'
import colors from '@colors'

export default StyleSheet.create({
  ProfileScreen: {
    justifyContent: 'flex-start',
    alignContent: 'center',
    gap: 10,

    flexGrow: 1,
    backgroundColor: colors.backgroundColor,
  },
  profileContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },
  userDetailsWrapper: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 30,
  },
  userDetails: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 10,
    paddingHorizontal: 20,
  },
  infoContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    gap: 5,
  },
  TitleInfoText: {
    color: colors.gray,
  },
  valueInfoText: {
    color: colors.black,
  },
  header: {
    minHeight: '10%',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
    color: colors.drak,
  },
  ph16: {
    paddingHorizontal: 16,
  },
  badgeNumber: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 55,
    backgroundColor: '#CB7C20',
  },
  badgeButton: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 20,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'space-between',
    width: '100%',
  },
  badgeContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
  },
  img: {
    width: 32,
    height: 32,
    borderRadius: 15,
  },
  imgContainer: {
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.tagBorders,
    position: 'relative',
  },
  imgView: {
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
})
