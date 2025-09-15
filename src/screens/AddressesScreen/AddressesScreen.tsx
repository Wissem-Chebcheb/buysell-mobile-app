import React from 'react'
import { Text, View } from 'react-native'
import AddressesScreenPresenter from './AddressesScreen.presenter'
import AddressCard from '@components/AddressCard'
import styles from './style'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { NavigationProp } from '@react-navigation/native'
import { ActivityIndicator } from 'react-native-paper'
import colors from '@config/colors'
import DeleteAddressConfirmationBottomSheet from './components/DeleteConfirmationBottomSheet'
import AuthCard from '@components/AuthCard/AuthCard'

interface Props {
  navigation: NavigationProp<any>
}
type AddressScreenType = Readonly<Props>
export default function AddressesScreen({ navigation }: AddressScreenType) {
  const {
    addressDataState,
    addressesLoading,
    confirmBottomSheetRef,
    snapPoints,
    deleteAddressIsLoading,
    deleteAddressMutation,
    refetchAddresses,
    deleteAddressId,
    setDeleteAddressId,
    loggedin,
    handleSelect,
  } = AddressesScreenPresenter()
  const buttonDisable = addressDataState?.length >= 3
  if (!loggedin) {
    return <AuthCard navigation={navigation} />
  }
  return (
    <View style={styles.container}>
      {addressesLoading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <>
          <View style={{ marginHorizontal: '5%' }}>
            {addressDataState?.map((item: any, index: number) => (
              <AddressCard
                default={item?.isDefault}
                key={item.id}
                id={item.id}
                navigation={navigation}
                name={item.name || `${t('seller_orders.Adresse')} ` + (index + 1)}
                address={item.fullAddress}
                phoneNumber={item.phoneNumber}
                onSelect={async () => {
                  await handleSelect(item?.id)
                }}
                setDeleteAddressId={setDeleteAddressId}
                deleteConfirmationBottomSheetRef={confirmBottomSheetRef}
                fromCart={false}
              />
            ))}
          </View>
          <View style={styles.noticeContainer}>
            <View style={styles.noticeTextContainer}>
              <Icons name="lightbulb-on-outline" size={25} color={'#FF8900'} />
              <Text style={styles.noticeText}>{t('addressScreen.limit_notice')}</Text>
            </View>
            <AppButton
              disabled={buttonDisable}
              text={t('addressScreen.btn')}
              onPress={() => {
                navigation.navigate('AddressMutationScreen')
              }}
              style={buttonDisable ? styles.addButtonDisabled : styles.addButton}
              textStyle={buttonDisable ? styles.addButtonTextDisabled : styles.addButtonText}
            />
          </View>
        </>
      )}
      <DeleteAddressConfirmationBottomSheet
        bottomSheetRef={confirmBottomSheetRef}
        deleteButtomSheetRef={confirmBottomSheetRef}
        deleteObjectLoading={deleteAddressIsLoading}
        deleteMutation={deleteAddressMutation}
        snapPoints={snapPoints}
        objectId={deleteAddressId}
        refetch={refetchAddresses}
      />
    </View>
  )
}
