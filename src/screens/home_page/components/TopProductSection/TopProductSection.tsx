import TopContentSection from '@components/TopContentSection'
import i18n from '@i18n/i18n.config'
import { renderProducts } from '@screens/home_page/renders/renders'
import { useGetTopProductsQuery } from '@services/redux/features/product/productApi'
import { ProductItem, Section } from '@Types/global.types'
import { StoreProp } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import React, { useEffect, useState } from 'react'

const TopProductSection = ({
  section,
  loggedin,
  navigation,
  logoutBottomSheetRef,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({ limit: 10, category: [] })
  const {
    data: productData,
    isLoading: productLoading,
    error: productError,
    refetch: productRefetch,
    status,
  } = useGetTopProductsQuery(
    {
      limit: filters.limit || 10,
      category: filters.category,
      activity: filters.activity,
      subCategory: filters.subCategory,
    },
    { refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      limit: section.filters?.limit
        ? section.filters?.limit
        : section.filters?.amount
          ? section.filters?.amount
          : 10,
      ...payload,
    })
  }, [section, activeTag?.value, refetchGlobal])
  useEffect(() => {
    productRefetch()
  }, [refetchGlobal])
  const handleSeeAll = () => {
    const { category, activity, subCategory } = filters
    navigation.navigate('TopProduct', {
      category,
      activity,
      subCategory,
    })
  }
  return (
    <TopContentSection
      navigationPath="TopProduct"
      handleSeeAll={handleSeeAll}
      selectedCategory={activeTag?.value}
      title={section.title_i18[i18n.language] || section.title}
      data={productData}
      loading={productLoading}
      renderItem={({ item, index }: { item: ProductItem; index: number }) =>
        renderProducts({ index, item, navigation, loggedin, logoutBottomSheetRef })
      }
      navigation={navigation}
    />
  )
}

export default TopProductSection
