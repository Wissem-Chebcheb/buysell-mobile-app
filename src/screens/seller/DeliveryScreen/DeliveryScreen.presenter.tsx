import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { RootState } from '@services/redux/store'
import { useGetSellerDeliveryCompanyBySellerIdQuery } from '@services/redux/features/sellerDeliveryCompany/sellerDeliveryCompanyApi'
import { useGetPersonalDeliveryBySellerIdQuery } from '@services/redux/features/PersonalDelivery/PersonalDeliveryApi'
import { useConfirmDialog } from '@components/ConfirmationDialog'
import BottomSheet from '@gorhom/bottom-sheet'
import { TouchableOpacity } from 'react-native'
import colors from '@config/colors'
import { ArrowLeft } from 'lucide-react-native'
import { exit } from '@utils/general'

interface Props {
  navigation: NavigationProp<ParamListBase>
  route: any
}

export const useDeliveryScreenpresenter = ({ navigation, route }: Props) => {
  const bottomSheetRef = useRef<BottomSheet>(null)
  const { openDialog, closeDialog } = useConfirmDialog({ bottomSheetRef })
  const { data: userData } = useSelector((state: RootState) => state.user)
  const { seller } = userData
  const { data, isLoading, isFetching, refetch } = useGetSellerDeliveryCompanyBySellerIdQuery({
    sellerId: seller?.id,
  })

  const {
    data: personalData,
    isLoading: persnaolLoading,
    isFetching: persnaolFetching,
    refetch: persnaolRefetch,
  } = useGetPersonalDeliveryBySellerIdQuery({
    sellerId: seller?.id,
  })

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', async () => {
      await refetch()
      await persnaolRefetch()
    })

    return unsubscribe
  }, [navigation])

  useFocusEffect(
    useCallback(() => {
      refetch()
      persnaolRefetch()
    }, [])
  )

  const navigateToDeliveryPersonnel = () => {
    navigation.navigate('DeliveryMutation')
  }
  const refreshSreen = () => {
    refetch()
    persnaolRefetch()
  }
  const backToPreviousScreen = () => {
    route?.params?.save
      ? navigation.navigate('AddOffer', {
          save: true,
        })
      : exit(navigation)
  }
  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={backToPreviousScreen} style={{ marginRight: 15 }}>
          <ArrowLeft size={24} color={colors.drak} />
        </TouchableOpacity>
      ),
    })
  }, [navigation, backToPreviousScreen])
  return {
    data,
    isLoading,
    isFetching,
    refetch,
    personalData,
    persnaolLoading,
    persnaolFetching,
    persnaolRefetch,
    sellerName: seller?.name as string,
    profilePath: seller?.profilePath,
    bottomSheetRef,
    openDialog,
    closeDialog,
    navigateToDeliveryPersonnel,
    refreshSreen,
  }
}
