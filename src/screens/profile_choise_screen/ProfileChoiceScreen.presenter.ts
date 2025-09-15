import { useAppDispatch, useAppSelector } from '@services/redux/hooks'
import crashlytics from '@react-native-firebase/crashlytics'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { useEffect } from 'react'
import { setChooseProfile } from '@services/redux/features/redirect/redirectApi'
import { useUpdateUserProfileMutation } from '@services/redux/features/user/userApi'

export default function useProfileChoiceScreenPresenter({
  navigation,
}: {
  navigation: NavigationProp<ParamListBase>
}) {
  const dispatch = useAppDispatch()
  const tokens = useAppSelector((state) => state.auth.tokens)
  crashlytics().log('Entering Profile Choice Screen')
  const backToChooseProfile = useAppSelector((state) => state.redirect.chooseProfile)
  const [updateUser] = useUpdateUserProfileMutation()
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (backToChooseProfile) {
        e.preventDefault()
        dispatch(setChooseProfile(false))
        navigation.navigate('Profile')
      }
    })

    return unsubscribe
  }, [navigation, backToChooseProfile])
  const updateTypeUser = async (isBecomeSeller: boolean) => {
    await updateUser({
      userDto: {
        isBecomeSeller,
      },
    }).unwrap()
  }
  return {
    dispatch,
    tokens,
    updateTypeUser,
  }
}
