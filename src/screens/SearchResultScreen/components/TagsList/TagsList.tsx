/* eslint-disable react/prop-types */
import TagItem from '@components/TagItem'
import { TagsProps } from '@Types/global.types'
import { FlatList, View, ViewStyle } from 'react-native'

interface TagsListProps {
  tags: TagsProps[]
  styles: ViewStyle
  removeTag: (tags: TagsProps[], indexToRemove: number) => void
}
const TagsList: React.FC<TagsListProps> = ({ tags, styles, removeTag }) => {
  return (
    <>
      {tags.length > 0 && (
        <View>
          <FlatList
            data={tags}
            style={styles}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TagItem
                tagStyle={{ marginLeft: 10, zIndex: 55555, flex: 1 }}
                key={item.value}
                tags={tags}
                value={item.value}
                index={index}
                removeTag={removeTag}
              />
            )}
            keyExtractor={(item, index) => item.value + index.toString()}
          />
        </View>
      )}
    </>
  )
}

export default TagsList
