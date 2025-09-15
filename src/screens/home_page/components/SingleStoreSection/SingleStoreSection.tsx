import TopContentSection from '@components/TopContentSection'
import i18n from '@i18n/i18n.config'
import { renderProducts } from '@screens/home_page/renders/renders'
import { useGetTopStoreOffersInfiniteQuery } from '@services/redux/features/product/productApi'
import { ProductItem, Section } from '@Types/global.types'
import { StoreProp } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import React, { useEffect, useMemo, useState } from 'react'

const SingleStoreSection = ({
  section,
  loggedin,
  navigation,
  logoutBottomSheetRef,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({
    limit: 10,
    orderBy: 'ASC',
    sortBy: 'DESC',
  })
  const { data: productRes, isLoading } = useGetTopStoreOffersInfiniteQuery(
    {
      storeId: filters?.store,
      limit: filters.limit,
      orderBy: filters.orderBy,
      sortBy: filters.sortBy,
    },
    { refetchOnMountOrArgChange: true, skip: !filters.store || section.items.length > 0 }
  )
  // Combine les pages de résultats
  const data = useMemo(() => productRes?.pages[0], [productRes])
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      ...section.filters,
      ...payload,
    })
  }, [section, activeTag?.value, refetchGlobal])

  const handleSeeAll = () => {
    navigation.navigate('StoreDetail', { id: filters.store, type: 'store' })
  }
  return (
    <TopContentSection
      navigationPath="TopProduct"
      selectedCategory={''}
      handleSeeAll={handleSeeAll}
      title={section?.title_i18[i18n.language] || section.title}
      data={section.items.length > 0 ? section.items : data?.offers || []}
      loading={isLoading}
      renderItem={({ item, index }: { item: ProductItem; index: number }) =>
        renderProducts({ index, item, navigation, loggedin, logoutBottomSheetRef })
      }
      hideViewAll={section.type === 'selected-offers'}
      navigation={navigation}
    />
  )
}

export default SingleStoreSection
