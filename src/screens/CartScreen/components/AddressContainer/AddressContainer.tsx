import AddressCard from '@components/AddressCard'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { NavigationProp } from '@react-navigation/native'
import React, { RefObject } from 'react'
import { ActivityIndicator, ScrollView, TouchableOpacity, View } from 'react-native'
import { Plus } from 'lucide-react-native'
import containerStyles from './style'
import i18next, { t } from 'i18next'
import EmptyAddress from '../EmptyAddress'

interface AddressContainerProps {
  addressIsLoading: boolean
  addressDataState: any
  navigation: NavigationProp<any>
  handleSelect: (id: string) => Promise<void>
  deleteConfirmationBottomSheetRef: RefObject<BottomSheetMethods> | null
  setDeleteAddressId: React.Dispatch<React.SetStateAction<string>>
  fromCart: boolean
}

type QdressContainerType = Readonly<AddressContainerProps>
export default function AddressContainer({
  addressDataState,
  addressIsLoading,
  handleSelect,
  navigation,
  deleteConfirmationBottomSheetRef,
  setDeleteAddressId,
  fromCart,
}: QdressContainerType) {
  const styles = containerStyles(i18next.language)
  return (
    <ScrollView automaticallyAdjustKeyboardInsets>
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Body.B16 text={t('cart.deliver_to')} style={{ fontWeight: 'bold' }} />
          <TouchableOpacity
            disabled={addressDataState?.length >= 3}
            onPress={() => {
              navigation.navigate('AddressMutationScreen')
            }}
          >
            <Plus
              size={25}
              strokeWidth={1}
              color={addressDataState?.length >= 3 ? colors.disabled : colors.drak}
            />
          </TouchableOpacity>
        </View>
        {addressIsLoading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : (
          <View style={{ height: '100%' }}>
            {!addressIsLoading && addressDataState.length === 0 && (
              <EmptyAddress navigation={navigation} />
            )}
            {addressDataState.map((item: any, index: number) => (
              <AddressCard
                key={item.id}
                default={item.isDefault}
                id={item.id}
                navigation={navigation}
                name={`${t('seller_orders.Adresse')}` + (index + 1)}
                address={item.fullAddress}
                phoneNumber={item.phoneNumber}
                onSelect={async () => await handleSelect(item.id)}
                setDeleteAddressId={setDeleteAddressId}
                deleteConfirmationBottomSheetRef={deleteConfirmationBottomSheetRef}
                fromCart={fromCart}
              />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  )
}
