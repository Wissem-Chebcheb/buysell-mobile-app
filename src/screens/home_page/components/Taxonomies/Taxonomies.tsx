import SmallCards from '@components/SmallCards'
import { NavigationProp } from '@react-navigation/native'
import { MainStackParamList, Section, TagType } from '@Types/global.types'
import React from 'react'
import { StyleSheet, View } from 'react-native'

const Taxonomies = ({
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
  return (
    <View style={styles.container}>
      <SmallCards
        sectionType={section.type}
        isLink={section.settings.filterType === 'link'}
        navigation={navigation}
        activeTag={activeTag}
        handleTagPress={handleTagPress}
        data={section.mixedItems}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
export default Taxonomies
