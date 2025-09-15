import TopContentSection from '@components/TopContentSection'
import { renderStores } from '@screens/home_page/renders/renders'
import { setFilterData } from '@services/redux/features/filter/filterSlice'
import { useSearchAllStoresQuery } from '@services/redux/features/search/searchApi'
import { useAppDispatch } from '@services/redux/hooks'
import { Section } from '@Types/global.types'
import { StoreProp, StoreTop } from '@Types/store.types'
import { generateFilterPayload } from '@utils/general'
import i18next from 'i18next'
import React, { useEffect, useState } from 'react'

const StoreSection = ({
  loggedin,
  logoutBottomSheetRef,
  navigation,
  section,
  activeTag,
  refetchGlobal,
}: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({ order: 'ASC' })
  const dispatch = useAppDispatch()
  const { data, isLoading, isFetching, refetch } = useSearchAllStoresQuery(
    {
      category: filters.category,
      activity: filters.activity,
      subCategory: filters.subCategory,
      page: 1,
      orderBy: filters.order,
    },
    { refetchOnMountOrArgChange: true, skip: section.items.length > 0 }
  )
  useEffect(() => {
    const payload = generateFilterPayload(activeTag, section)
    setFilters({
      ...(section.filters.order && { order: section.filters.order }),
      ...payload,
    })
  }, [section, activeTag?.value, refetchGlobal])
  useEffect(() => {
    section.items.length === 0 && refetch()
  }, [refetchGlobal])
  const handleSeeAll = () => {
    dispatch(setFilterData(filters))
    navigation.navigate('SearchResult')
  }
  return (
    <TopContentSection
      title={section.title_i18?.[i18next.language] || section.title}
      selectedCategory={''}
      handleSeeAll={handleSeeAll}
      navigationPath="TopStore"
      data={section.items.length > 0 ? section.items : data?.stores}
      loading={isLoading || isFetching}
      renderItem={({ item, index }: { item: StoreTop; index: number }) =>
        renderStores({ index, item, navigation, loggedin, logoutBottomSheetRef })
      }
      hideViewAll={section.type === 'selected-stores'}
      navigation={navigation}
    />
  )
}

export default StoreSection
