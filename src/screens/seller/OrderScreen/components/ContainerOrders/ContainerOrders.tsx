import { NavigationProp, ParamListBase } from '@react-navigation/native'
import React, { Children, Dispatch, FC, ReactNode, RefObject, SetStateAction } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import styles from '../../style'
import { ArrowLeft, ArrowUpDown, Filter } from 'lucide-react-native'
import colors from '@config/colors'
import { t } from 'i18next'
import TabSwitcher from '@components/TabSwitcher'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import AppButton from '@components/basic/buttons/app_button'
import ActionTouchable from '@components/ActionTouchable'
import BottomSheet from '@gorhom/bottom-sheet'
import SelectDropdown from 'react-native-select-dropdown'
import { TabItem } from '@Types/global.types'
import { Order } from '@Types/order.types'
import { exit } from '@utils/general'

interface ContainerProps {
  navigation: NavigationProp<ParamListBase>
  bottomSheetRef: RefObject<BottomSheet>
  sortBottomSheetRef: RefObject<BottomSheet>
  typeDropdownRef: RefObject<SelectDropdown>
  items: TabItem[]
  setActiveTab: Dispatch<SetStateAction<number>>
  activeTab: number
  orders: Order[]
  completedOrders: any[]
  children: ReactNode
  parcelsExist: boolean
}
const ContainerOrders: FC<ContainerProps> = ({
  navigation,
  bottomSheetRef,
  typeDropdownRef,
  items,
  setActiveTab,
  activeTab,
  orders,
  completedOrders,
  parcelsExist,
  sortBottomSheetRef,
  children,
}) => {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity style={{ paddingHorizontal: 10 }} onPress={() => exit(navigation)}>
          <ArrowLeft size={24} color={colors.drak} />
        </TouchableOpacity>
        <Text style={styles.headerText}>{t('profile.my_orders')}</Text>
        <View style={{ paddingHorizontal: 10 }} />
      </View>
      <View style={{ flex: 1, gap: 20, backgroundColor: colors.backgroundColor }}>
        <TabSwitcher
          items={items}
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          firstData={orders}
          secondData={completedOrders}
          parcelsExist={parcelsExist}
        />
        {activeTab !== 3 && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingLeft: 16,
              gap: 30,
            }}
          >
            <View style={{ flex: 1, maxHeight: 55 }}>
              {/* <AppDropDownSelect
                ref={typeDropdownRef}
                data={[
                  { label: 'Offres', value: 'offer' },
                  { label: 'Services', value: 'service' },
                ]}
                extraStyles={{ borderColor: colors.tagBorders, height: 50 }}
                onSelect={() => {}}
                buttonTextAfterSelection={(selectedItem: { id: string; label: string }) => {
                  return selectedItem.label
                }}
                rowTextForSelection={(item: { id: string; label: string }) => {
                  return item.label
                }}
                renderCustomizedButtonChild={(selectedItem: { id: string; label: string }) => (
                  <AppButton
                    text={selectedItem ? selectedItem.label : 'Offres'}
                    style={styles.dropdownCustomButtonStyle}
                    textStyle={[
                      styles.dropdownCustomButtonTextStyle,
                      selectedItem && { color: colors.drak },
                    ]}
                    onPress={() => {
                      typeDropdownRef.current?.openDropdown()
                    }}
                  />
                )}
              /> */}
            </View>
            <View style={styles.actionsContainer}>
              <ActionTouchable
                title={t('seller_offers.sort')}
                onPress={() => sortBottomSheetRef.current?.snapToIndex(0)}
                icon={<ArrowUpDown size={16} color={colors.purpleColor} />}
              />
              <ActionTouchable
                title={t('seller_offers.filter')}
                icon={<Filter size={16} color={colors.purpleColor} />}
                onPress={() => bottomSheetRef.current?.snapToIndex(0)}
              />
            </View>
          </View>
        )}

        <View style={styles.container}>{children}</View>
      </View>
    </View>
  )
}

export default ContainerOrders
