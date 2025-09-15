import React from 'react'
import { MainStackParamList, mixedItem, Section, TagType } from '@Types/global.types'
import { StyleSheet, Text, FlatList, TouchableOpacity, View } from 'react-native'
import colors from '@config/colors'
import { NavigationProp } from '@react-navigation/native'

const SmallCards = ({
  data,
  activeTag,
  handleTagPress,
  navigation,
  isLink,
  sectionType,
}: {
  data: mixedItem[]
  handleTagPress: (tag: TagType) => void
  activeTag: TagType
  navigation: NavigationProp<MainStackParamList, 'Category'>
  isLink: boolean
  sectionType: Section['type']
}) => {
  const navigate = (item: mixedItem) => {
    const type =
      item.entity === 'sub-category' ? 'subCategory' : item.entity ? item.entity : sectionType
    if (sectionType === 'taxonomies') {
      if (item?.filterType === 'link') {
        navigation.navigate('Category', {
          code: item.data.code,
          label: item.data.label,
          type: type,
          categoryCode: item.data?.categoryCode,
        })
      } else {
        item.code == activeTag?.value
          ? handleTagPress(null)
          : handleTagPress({
              value: item.code,
              type,
            })
      }
    } else {
      if (isLink) {
        navigation.navigate('Category', {
          code: item?.code,
          label: item?.label,
          type: 'category',
        })
      } else {
        item.code == activeTag?.value
          ? handleTagPress(null)
          : handleTagPress({
              value: item.code,
              type,
            })
      }
    }
  }
  return (
    <View style={styles.container}>
      <FlatList
        style={{ gap: 8 }}
        data={data}
        horizontal
        renderItem={({ item }) => (
          <TouchableOpacity
            style={item.code == activeTag?.value ? styles.BadgeActive : styles.Badge}
            onPress={() => navigate(item)}
          >
            {/* <Layers3
              size={20}
              color={activeTag?.value === item.code ? colors.backgroundColor : colors.drak}
            /> */}
            <Text
              style={{
                fontSize: 12,
                lineHeight: 20,
                fontFamily: 'Inter-Regular',
                color: item.code === activeTag?.value ? colors.backgroundColor : '#979797',
              }}
            >
              {item?.data?.label ? item?.data.label : item?.label}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ gap: 8 }}
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
      />
    </View>
  )
}

export default SmallCards

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  Badge: {
    paddingHorizontal: 10,
    height: 41,
    borderRadius: 20,
    gap: 8,
    flexDirection: 'row',
    borderColor: colors.tagBorders,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  BadgeActive: {
    paddingHorizontal: 10,
    height: 41,
    borderRadius: 20,
    gap: 8,
    flexDirection: 'row',
    borderColor: 'gray',
    borderWidth: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
