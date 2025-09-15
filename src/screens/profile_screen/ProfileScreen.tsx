import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import styles from './style/index'
import { useProfileScreenPresenter } from './ProfileScreen.presenter'
import PressableItem from './components/PressableItem/PressableItem'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { BadgeCheck, ChevronDown, User } from 'lucide-react-native'
import userProfile from '@assets/png/user.png'
import Config from 'react-native-config'
import { CopilotStep } from 'react-native-copilot'
import { setIsSeller } from '@services/redux/features/user/userSlice'
import ProfileBottomSheet from './components/ProfileBottomSheet/ProfileBottomSheet'
import i18next, { t } from 'i18next'
import ProfileItemsComponent from './data'
import Toast from 'react-native-toast-message'
import LogoutBottomSheet from './components/LogoutBottomSheet/LogoutBottomSheet'
import LanguageScreen from '@screens/LanguageScreen'
import StoreDisabledModal from './components/StoreDisabledModal'

interface ProfileScreenProps {
  navigation: NavigationProp<ParamListBase>
}
// eslint-disable-next-line no-empty-pattern
const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }: ProfileScreenProps) => {
  const {
    dispatch,
    userState,
    profileBottomSheetRef,
    logoutBottomSheetRef,
    viewRef,
    WalkthroughableView,
    picture,
    snapPoints,
    isSeller,
    loggedin,
    sellerType,
    sellerStatus,
  } = useProfileScreenPresenter()
  const {
    profileItems1,
    profileItems2,
    profileItems3,
    profileItems4,
    closeModalStoreDisabled,
    showModalStoreDisabled,
    openModalStoreDisabled,
  } = ProfileItemsComponent({
    isSeller: isSeller ? true : false,
    loggedin: loggedin,
    sellerType,
  })
  return (
    <>
      <StoreDisabledModal onClose={closeModalStoreDisabled} visible={openModalStoreDisabled} />
      <View style={styles.ProfileScreen}>
        <View style={styles.header}>
          <Text style={styles.headerText}>{t('profile.my_account')}</Text>
        </View>
        {isSeller && loggedin && (
          <>
            <TouchableOpacity
              style={styles.ph16}
              onPress={() => profileBottomSheetRef.current?.snapToIndex(0)}
            >
              <CopilotStep text={t('profile.profile_section')} order={1} name="openApp">
                <WalkthroughableView style={styles.badgeButton}>
                  <View style={styles.imgView}>
                    <View style={styles.imgContainer} ref={viewRef}>
                      {/* <ActivityIndicator
                          style={{ position: 'absolute', top: '20%', left: '20%' }}
                        /> */}
                      <Image
                        style={styles.img}
                        source={
                          picture ? { uri: `${Config.BASE_URL}/${picture}` } : userProfile
                        }
                      />
                    </View>
                    <Body.B16
                      text={isSeller ? `${userState.data?.seller?.name}` : ''}
                      color={colors.goodBlack}
                    />
                    {sellerStatus === 'validated' && sellerType !== 'particular' && (
                      <BadgeCheck size={20} fill={colors.goodGreen} color={colors.white} />
                    )}
                  </View>

                  <View>
                    <ChevronDown color={colors.drak} />
                  </View>
                </WalkthroughableView>
              </CopilotStep>
              <View />
            </TouchableOpacity>

            {/* <View style={styles.badgeContainer}>
                <TouchableOpacity
                  style={styles.badgeButton}
                >
                  <View style={{ flexDirection: 'row', gap: 5 }}>
                    <FileStack size={22} color={'#CB7C20'} />
                    <Body.B14 text={t('profile.request_title')} color={colors.goodBlack} />
                  </View>

                  <View />
                  <View style={styles.badgeNumber}>
                    <Body.B14 text={0} color={colors.white} />
                  </View>
                </TouchableOpacity>
              </View> */}
          </>
        )}
        {userState?.data?.seller && !userState?.isSeller && loggedin && (
          <View style={styles.badgeContainer}>
            <TouchableOpacity
              style={styles.badgeButton}
              onPress={() => {
                if (userState?.data?.seller?.deletedAt) {
                  showModalStoreDisabled()
                  return
                }
                dispatch(setIsSeller({ isSeller: true }))
                Toast.show({
                  type: 'success',
                  text1: t('alerts.switch_seller'),
                  visibilityTime: 500,
                  autoHide: true,
                  onPress: () => Toast.hide(),
                  swipeable: false,
                })
              }}
            >
              <View
                style={{
                  flexDirection: i18next.language === 'ar' ? 'row-reverse' : 'row',
                  gap: 5,
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <User size={22} color={'#CB7C20'} />
                <Body.B16
                  text={
                    !userState.data?.seller?.deletedAt
                      ? t('profile.access_seller') +
                        ' - ' +
                        userState?.data?.seller?.stores?.[0]?.name
                      : t('common.store_disabled')
                  }
                  color={colors.goodBlack}
                  numberOfLines={1}
                  style={{ width: '90%' }}
                />
              </View>

              <View />
            </TouchableOpacity>
          </View>
        )}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 10, paddingBottom: 10 }}>
          {!userState?.isSeller && loggedin && (
            <View style={styles.profileContainer}>
              {profileItems1?.map((item) => (
                <PressableItem
                  key={item?.id}
                  icon={item?.icon}
                  text={item?.text}
                  disabled={item?.disabled}
                  onPress={() => navigation.navigate(item.src)}
                />
              ))}
            </View>
          )}
          <View style={styles.profileContainer}>
            {profileItems2?.map((item) => {
              return item.id === 3 ? (
                <LanguageScreen key={item.id} navigation={navigation} {...item} />
              ) : (
                <PressableItem
                  key={item.id}
                  icon={item.icon}
                  text={item.text}
                  onPress={() => {
                    navigation.navigate(item.src, { ...item?.props })
                  }}
                />
              )
            })}
          </View>
          {!userState?.data?.seller && loggedin && (
            <View style={styles.profileContainer}>
              {profileItems3.map((item) => (
                <PressableItem
                  key={item.id}
                  icon={item.icon}
                  text={item.text}
                  onPress={() => navigation.navigate(item.src, { ...item?.props })}
                />
              ))}
            </View>
          )}
          <View style={styles.profileContainer}>
            {loggedin &&
              profileItems4.map((item) => (
                <PressableItem
                  key={item.id}
                  icon={item.icon}
                  text={item.text}
                  onPress={async () => {
                    logoutBottomSheetRef?.current?.snapToIndex(0)
                  }}
                />
              ))}
          </View>
        </ScrollView>
        <ProfileBottomSheet
          data={userState.data}
          bottomSheetRef={profileBottomSheetRef}
          snapPoints={snapPoints}
          navigation={navigation}
          dispatch={dispatch}
          setIsSeller={setIsSeller}
        />
      </View>

      <LogoutBottomSheet
        navigation={navigation}
        bottomSheetRef={logoutBottomSheetRef}
        snapPoints={snapPoints}
      />
    </>
  )
}

export default ProfileScreen
