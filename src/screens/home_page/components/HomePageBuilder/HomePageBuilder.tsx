import ProductSection from '@screens/home_page/components/ProductSection'
import StoreSection from '@screens/home_page/components/StoreSection'
import Taxonomies from '@screens/home_page/components/Taxonomies'
import TopStoreSection from '@screens/home_page/components/TopStoreSection'
import VideoSection from '@components/VideoSection'
import BottomSheet from '@gorhom/bottom-sheet'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { Section, TagType } from '@Types/global.types'
import React, { useRef } from 'react'
import { View } from 'react-native'
import CategorieList from '@screens/home_page/components/SubCategorieList'
import TopProductSection from '../TopProductSection'
import SingleStoreSection from '../SingleStoreSection'
import PromoSections from '../PromoSections'

interface HomePageContentProps {
  sections: Section[]
  lang: string
  logoutBottomSheetRef: React.RefObject<BottomSheet>
  loggedin: boolean
  navigation: NavigationProp<ParamListBase>
  handleTagPress: (tag: TagType) => void
  activeTag: TagType
  refetchGlobal: boolean
}
const HomePageBuilder = ({
  sections,
  lang,
  loggedin,
  logoutBottomSheetRef,
  navigation,
  handleTagPress,
  activeTag,
  refetchGlobal,
}: HomePageContentProps) => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])
  const sectionComponents: Record<string, React.ElementType> = {
    taxonomies: Taxonomies,
    category: CategorieList,
    activity: CategorieList,
    'stores-top': TopStoreSection,
    stores: StoreSection,
    'selected-stores': StoreSection,
    'offers-top': TopProductSection,
    offers: ProductSection,
    videos: VideoSection,
    'single-store': SingleStoreSection,
    'selected-offers': SingleStoreSection,
    promo: PromoSections,
  }
  return (
    <View>
      {sections
        .filter((section) => {
          const hideLang = section.settings?.hideLang
          return !Array.isArray(hideLang) || !hideLang.includes(lang)
        })
        .map((section) => {
          const SectionComponent = sectionComponents[section.type]
          if (!SectionComponent) return null

          return (
            <View
              key={section.id}
              ref={(ref) => {
                if (ref) sectionRefs.current[section.id] = ref
              }}
              style={{ width: '100%' }}
            >
              <SectionComponent
                section={section}
                activeTag={activeTag}
                navigation={navigation}
                handleTagPress={handleTagPress}
                loggedin={loggedin}
                logoutBottomSheetRef={logoutBottomSheetRef}
                refetchGlobal={refetchGlobal}
              />
            </View>
          )
        })}
    </View>
  )
}

export default HomePageBuilder
