import TopContentSection from '@components/TopContentSection'
import i18n from '@i18n/i18n.config'
import { renderProducts } from '@screens/home_page/renders/renders'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import {
  useGetTopProductsQuery,
  useSearchAllProductsQuery,
} from '@services/redux/features/product/productApi'
import { useAppDispatch } from '@services/redux/hooks'
import { ProductItem, Section } from '@Types/global.types'
import { StoreProp } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import React, { useEffect, useState } from 'react'

const ProductSection = ({
  section,
  loggedin,
  navigation,
  logoutBottomSheetRef,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const dispatch = useAppDispatch()
  const [filters, setFilters] = useState<Section['filters']>({ sellerType: [], category: [] })
  const {
    data,
    isLoading,
    error,
    refetch: productRefetch,
  } = useSearchAllProductsQuery(
    {
      page: 1,
      sellerType: filters.sellerType,
      category: filters.category,
      activity: filters.activity,
      subCategory: filters.subCategory,
    },
    { refetchOnMountOrArgChange: true }
  )
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      sellerType: section.filters?.sellerType || [],
      ...payload,
    })
  }, [section, activeTag?.value, refetchGlobal])
  const handleSeeAll = () => {
    dispatch(setFilterData(filters))
    navigation.navigate('SearchResult')
  }
  useEffect(() => {
    productRefetch()
  }, [refetchGlobal])
  return (
    <TopContentSection
      navigationPath="TopProduct"
      selectedCategory={''}
      handleSeeAll={handleSeeAll}
      title={section.title_i18[i18n.language] || section.title}
      data={data?.offers || []}
      loading={isLoading}
      renderItem={({ item, index }: { item: ProductItem; index: number }) =>
        renderProducts({ index, item, navigation, loggedin, logoutBottomSheetRef })
      }
      navigation={navigation}
    />
  )
}

export default ProductSection
