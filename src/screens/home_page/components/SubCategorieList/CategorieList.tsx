import SmallCards from '@components/SmallCards'
import { NavigationProp } from '@react-navigation/native'
import { useGetAllCategoriesQuery } from '@services/redux/features/activities/activitiesApi'
import { MainStackParamList, Section, TagType } from '@Types/global.types'
import React from 'react'

const CategorieList = ({
  section,
  handleTagPress,
  activeTag,
  navigation,
}: {
  section: Section
  activeTag: TagType
  handleTagPress: (tag: TagType) => void
  navigation: NavigationProp<MainStackParamList, 'Category'>
}) => {
  const { data } = useGetAllCategoriesQuery({})
  return (
    <SmallCards
      sectionType={section.type}
      isLink={section.settings.filterType === 'link'}
      navigation={navigation}
      activeTag={activeTag}
      handleTagPress={handleTagPress}
      data={section.items ? section.items : data}
    />
  )
}

export default CategorieList
