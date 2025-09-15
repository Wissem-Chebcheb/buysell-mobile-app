import { View, Pressable } from 'react-native'
import React from 'react'
import Body from '@components/Text/Body'
import styles from './style'
import colors from '@config/colors'
import { TabItem } from '@Types/global.types'

const TabSwitcher = ({
  items,
  activeTab,
  setActiveTab,
  firstData,
  secondData,
  parcelsExist,
  ordersCustomer,
}: {
  items: TabItem[]
  activeTab: number
  setActiveTab: React.Dispatch<React.SetStateAction<number>>
  firstData?: unknown[]
  secondData?: unknown[]
  parcelsExist: boolean
  ordersCustomer?: boolean
}) => {
  return (
    <View style={styles.tabContainer}>
      {items.map((item: TabItem) => (
        <Pressable
          key={item.id}
          style={activeTab == item.id ? styles.activeTabItem : styles.tabItem}
          onPress={() => {
            !item?.disabled && setActiveTab(item.id)
          }}
        >
          <Body.B16
            text={item.label}
            color={activeTab == item.id ? colors.drak : colors.disabled}
            textAlign={'center'}
            fontWeight={activeTab == item.id ? 'Bold' : 'Regular'}
          />
          {item.id == 1 && firstData && firstData?.length !== 0 && (
            <View style={styles.notificationDot} />
          )}
          {item.id == 2 && secondData && secondData?.length !== 0 && !ordersCustomer && (
            <View style={styles.notificationDot} />
          )}
          {item.id == 3 && parcelsExist && <View style={styles.notificationDot} />}
        </Pressable>
      ))}
    </View>
  )
}

export default TabSwitcher
