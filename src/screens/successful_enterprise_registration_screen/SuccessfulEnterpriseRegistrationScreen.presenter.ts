import { useAppDispatch } from '@services/redux/hooks'
import crashlytics from '@react-native-firebase/crashlytics'

export default function useSuccessfulEnterpriseRegistrationScreenPresenter() {
  crashlytics().log('Entering SuccessfulEnterpriseRegistration Screen')
  const dispatch = useAppDispatch()
  return {
    dispatch,
  }
}
