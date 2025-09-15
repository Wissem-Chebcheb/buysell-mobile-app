import { useCallback, useEffect, useState } from 'react'
import { useGetSellerFavoriteInfiniteQuery } from '@services/redux/features/user/userApi'
import { useFocusEffect } from '@react-navigation/native'
import { TabItem } from '@Types/global.types'
import { t } from 'i18next'
import { RootState } from '@services/redux/store'
import { useSelector } from 'react-redux'
import { useGetFavoriteOffersInfiniteQuery } from '@services/redux/features/product/productApi'

interface Props {
  navigation: any
}

export const useFavoriteScreenpresenter = ({ navigation }: Props) => {
  const [activeTab, setActiveTab] = useState<number>(1)

  const {
    data: productResults,
    isLoading: productIsLoading,
    refetch: productRefetch,
    hasNextPage,
    fetchNextPage,
  } = useGetFavoriteOffersInfiniteQuery({ take: 10 })
  const {
    data: sellerResults,
    refetch: sellerRefetch,
    fetchNextPage: sellerfetchNextPage,
    hasNextPage: sellerHasNextPage,
  } = useGetSellerFavoriteInfiniteQuery({
    take: 10,
  })

  const authState = useSelector((state: RootState) => state.auth)
  const productData = productResults?.pages.flatMap((page) => page.data) ?? []
  const sellerData = sellerResults?.pages.flatMap((page) => page.data) ?? []
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', async () => {
      await productRefetch()
    })
    return unsubscribe
  }, [navigation])

  useFocusEffect(
    useCallback(() => {
      productRefetch()
      sellerRefetch()
    }, [])
  )

  const items: TabItem[] = [
    { id: 1, label: t('tab.offers') },
    { id: 2, label: t('tab.sellers') },
  ]
  const loadMoreProduct = () => {
    if (hasNextPage) {
      fetchNextPage()
    }
  }
  const loadMoreSeller = () => {
    if (sellerHasNextPage) {
      sellerfetchNextPage()
    }
  }
  const refreshPage = () => {
    productRefetch()
    sellerRefetch()
  }
  return {
    activeTab,
    setActiveTab,
    items,
    productIsLoading,
    productData,
    sellerData,
    loggedin: authState.loggedin,
    sellerHasNextPage,
    loadMoreProduct,
    loadMoreSeller,
    refreshPage,
  }
}
