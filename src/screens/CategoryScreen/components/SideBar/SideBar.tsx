/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { Pressable, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import colors from '@config/colors'
import styles from './style'
import { SideBarProps } from '@Types/global.types'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Body from '@components/Text/Body'
const SideBar: React.FC<SideBarProps> = ({
  items,
  handleSelected,
  activeItem,
  activeName,
  currentTitle,
  handleBreadcrumb,
  loading,
}) => {
  const renderItem = ({ item }: { item: any }) => {
    const isActive = activeItem?.subCategory?.code === item.code
    // const isBefore = item.id == parseInt(activeItem?.code) - 1
    return (
      <Pressable
        style={isActive ? styles.activeCategoryItem : styles.categoryItem}
        onPress={() => {
          if (activeItem?.subCategory?.code == item.code) {
            handleSelected(null)
          } else {
            handleSelected({ code: item.code, label: item.label })
          }
        }}
      >
        {/* {React.cloneElement(<Layers3 size={24} color={colors.drak} />, {
          color: isActive ? colors.purpleColor : colors.drak,
        })} */}
        <Body.B12
          text={item.label}
          style={[styles.categoryText, { color: isActive ? colors.purpleColor : colors.drak }]}
        />

        {isActive || item.code == items.length ? null : <View style={styles.separator} />}
      </Pressable>
    )
  }
  const getLabel = () => {}
  return (
    <View style={styles.container}>
      {activeItem && activeName !== 'activity' && (
        <TouchableOpacity onPress={handleBreadcrumb} style={styles.headerSibeBar}>
          <MaterialIcons name="arrow-back" color={colors.disabled} size={16} />
          <Body.B12
            text={
              activeName !== 'subCategory-list' ? currentTitle : activeItem.category?.label
            }
            style={{ fontFamily: 'Inter-Bold' }}
          />
        </TouchableOpacity>
      )}
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size={'large'} color={colors.mainColor} />
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
        />
      )}
    </View>
  )
}

export default SideBar
