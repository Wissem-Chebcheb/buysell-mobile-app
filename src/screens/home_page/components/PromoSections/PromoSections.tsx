import TopContentSection from '@components/TopContentSection'
import i18n from '@i18n/i18n.config'
import { renderProducts, renderStores } from '@screens/home_page/renders/renders'
import { useGetPromosQuery } from '@services/redux/features/product/productApi'
import { ProductItem, Section, StoreItem } from '@Types/global.types'
import { StoreProp } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import React, { useEffect, useMemo, useState } from 'react'

const PromoSections = ({
  section,
  loggedin,
  navigation,
  logoutBottomSheetRef,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({
    limit: 10,
    sortBy: 'orderIndex',
  })
  const { data, isLoading } = useGetPromosQuery(
    {
      id: filters?.promoId,
      limit: filters.limit,
      sortBy: filters.sortBy,
    },
    { refetchOnMountOrArgChange: true, skip: !filters.promoId }
  )
  // Combine les pages de résultats
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      ...section.filters,
      ...payload,
    })
  }, [section, activeTag?.value, refetchGlobal])

  const handleSeeAll = () => {
    navigation.navigate('promo', {
      limit: filters.limit || 10,
      slug: section.promo.slug,
      sortBy: filters.sortBy,
      title: section?.title_i18[i18n.language] || section.title,
      promoType: section.promo.type,
    })
  }
  return (
    <TopContentSection
      navigationPath="TopProduct"
      selectedCategory={''}
      handleSeeAll={handleSeeAll}
      title={section?.title_i18[i18n.language] || section.title}
      data={data?.items || []}
      loading={isLoading}
      renderItem={({ item, index }: { item: StoreItem; index: number }) => {
        return section.promo.type === 'store'
          ? renderStores({
              index,
              item: item.itemData,
              navigation,
              loggedin,
              logoutBottomSheetRef,
            })
          : renderProducts({
              index,
              item: item.itemData,
              navigation,
              loggedin,
              logoutBottomSheetRef,
            })
      }}
      hideViewAll={section.type === 'selected-offers'}
      navigation={navigation}
    />
  )
}

export default PromoSections
