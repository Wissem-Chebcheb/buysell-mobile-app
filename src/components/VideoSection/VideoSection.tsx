import TopContentSection from '@components/TopContentSection'
import VideoCard from '@components/VideoCard'
import i18n from '@i18n/i18n.config'
import { useGetReelsInfiniteQuery } from '@services/redux/features/stream/streamApi'
import { Section, VideoProps } from '@Types/global.types'
import { StoreProp } from '@Types/store.types'
import { streamingOrderByKeys } from '@utils/constants'
import { getRandomValue } from '@utils/general'
import React, { useEffect, useState } from 'react'

const VideoSection = ({ navigation, section, activeTag }: StoreProp) => {
  const [filters, setFilters] = useState<Section['filters']>({
    limit: 10,
    orderBy: getRandomValue(streamingOrderByKeys),
  })
  const { data: allResults, isLoading } = useGetReelsInfiniteQuery(
    {
      limit: filters.limit,
      categoryCode: filters.categoryCode || '',
      subCategoryCode: filters.subCategoryCode || '',
      activityCode: filters.activityCode || '',
      orderBy: filters.orderBy,
    },
    { refetchOnMountOrArgChange: true }
  )
  const reels = allResults?.pages.flatMap((page) => page.videos) ?? []
  useEffect(() => {
    setFilters({
      limit: section.filters.limit || 10,
      orderBy:
        section.filters.orderBy === 'random'
          ? getRandomValue(streamingOrderByKeys)
          : section.filters.orderBy || '',
      categoryCode:
        activeTag?.value &&
        activeTag.type === 'category' &&
        section.settings.filterType === 'page'
          ? [activeTag.value]
          : section.filters?.categoryCode
            ? [section.filters?.categoryCode]
            : [],
      activityCode:
        activeTag?.value &&
        activeTag.type === 'activity' &&
        section.settings.filterType === 'page'
          ? [activeTag.value]
          : section.filters?.activityCode || [],
      subCategoryCode:
        activeTag?.value &&
        activeTag.type === 'subCategory' &&
        section.settings.filterType === 'page'
          ? [activeTag.value]
          : section.filters?.subCategoryCode,
    })
  }, [section, activeTag?.value])
  const handleSeeAll = () => {
    navigation.navigate('Stream', {
      activityCode: filters.activityCode,
      categoryCode: filters.categoryCode,
      subCategoryCode: filters.subCategoryCode,
      orderBy: filters.orderBy,
    })
  }
  return (
    <TopContentSection
      handleSeeAll={handleSeeAll}
      navigationPath="Stream"
      selectedCategory={activeTag?.value}
      title={section.title_i18?.[i18n.language] || section.title}
      data={reels}
      loading={isLoading}
      renderItem={({ item, index }: { item: VideoProps; index: number }) => (
        <VideoCard
          filters={filters}
          key={index}
          index={index}
          navigation={navigation}
          video={item}
        />
      )}
      navigation={navigation}
    />
  )
}

export default VideoSection
