import TopContentSection from '@components/TopContentSection'
import i18n from '@i18n/i18n.config'
import { useFocusEffect } from '@react-navigation/native'
import { renderStores } from '@screens/home_page/renders/renders'
import { useGetTopStoresQuery } from '@services/redux/features/seller/sellerApi'
import { Section } from '@Types/global.types'
import { StoreProp, StoreTop } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import React, { useCallback, useEffect, useState } from 'react'

const TopStoreSection = ({
  loggedin,
  logoutBottomSheetRef,
  navigation,
  section,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({ limit: 10, orderBy: 'ASC' })
  const {
    data: storeEnterpriseData,
    isLoading: storeEnterpriseLoading,
    refetch: storeEnterpriseRefetch,
    error: storeEnterpriseError,
  } = useGetTopStoresQuery(
    {
      limit: filters.limit || 10,
      category: filters.category,
      activity: filters.activity,
      subCategory: filters.subCategory,
      type: filters.type,
    },
    { refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      limit: section.filters.limit,
      type: section.filters.type,
      orderBy: section.filters.order,
      amount: section.filters.amount,
      ...payload,
    })
    storeEnterpriseRefetch()
  }, [section, activeTag?.value, refetchGlobal])
  useFocusEffect(
    useCallback(() => {
      storeEnterpriseRefetch()
    }, [refetchGlobal])
  )
  const handleSeeAll = () => {
    const { category, activity, subCategory, type } = filters
    navigation.navigate('TopStore', { category, activity, subCategory, type })
  }
  return (
    <TopContentSection
      title={section.title_i18?.[i18n.language] || section.title}
      selectedCategory={activeTag?.value}
      navigationPath="TopStore"
      handleSeeAll={handleSeeAll}
      data={storeEnterpriseData}
      loading={storeEnterpriseLoading}
      renderItem={({ item, index }: { item: StoreTop; index: number }) =>
        renderStores({ index, item, navigation, loggedin, logoutBottomSheetRef })
      }
      navigation={navigation}
    />
  )
}

export default TopStoreSection
