import { useCallback, useEffect } from 'react'
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native'
import { useGetDeliveryPricingQuery } from '@services/redux/features/deliveryCompany/companyApi'
import { PricingData } from '@Types/delivery.types'
interface Props {
  navigation: NavigationProp<ParamListBase>
  companyId: string
  sellerId: string
}

export const useDeliveryPricingScreenpresenter = ({
  navigation,
  companyId,
  sellerId,
}: Props) => {
  const { data, isLoading, isFetching, refetch } = useGetDeliveryPricingQuery<{
    data: PricingData[]
    isLoading: boolean
    isFetching: boolean
  }>(
    {
      companyId,
      sellerId,
    },
    { skip: !companyId && !sellerId }
  )

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', async () => {
      await refetch()
    })

    return unsubscribe
  }, [navigation])

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )

  return {
    data,
    isLoading,
    isFetching,
    refetch,
  }
}
