import React, { RefObject } from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import styles from './style'
import { Edit, Trash2 } from 'lucide-react-native'
import colors from '@config/colors'
import { formatPhoneNumber } from '@utils/format'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types'

interface Props {
  id: string
  name: string
  address: string
  phoneNumber: string
  onSelect: any
  navigation: NavigationProp<ParamListBase>
  deleteConfirmationBottomSheetRef: RefObject<BottomSheetMethods> | null
  setDeleteAddressId: React.Dispatch<React.SetStateAction<string>>
  fromCart: boolean
  default?: boolean
}
type AddressCardType = Readonly<Props>
const AddressCard: React.FC<AddressCardType> = (props) => {
  const isSelected = props?.default === true
  const containerStyle = [styles.container, isSelected && styles.containerSelected]

  const radioButtonStyle = [
    styles.radioButtonContainer,
    isSelected && styles.radioButtonContainerSelected,
  ]

  return (
    <TouchableOpacity style={containerStyle} onPress={props.onSelect}>
      <View style={radioButtonStyle}>
        <View style={isSelected && styles.radioButtonSelected} />
      </View>
      <View style={[styles.infoContainer]}>
        <Text style={styles.name}>{props.name}</Text>

        <Text style={styles.phoneNumber}>{formatPhoneNumber(props.phoneNumber)}</Text>
        <Text style={styles.address} numberOfLines={1} ellipsizeMode="tail">
          {props.address}
        </Text>
      </View>
      <View style={styles.iconContainer}>
        <TouchableOpacity
          onPress={() =>
            props.navigation.navigate('AddressMutationScreen', { addressId: props.id })
          }
          style={styles.iconButton}
        >
          <Edit style={styles.icon} size={props.fromCart ? 20 : 25} color={colors.drak} />
        </TouchableOpacity>
        {!props.fromCart && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              props.setDeleteAddressId(props.id)
              props.deleteConfirmationBottomSheetRef?.current?.snapToIndex(0)
            }}
          >
            <Trash2 strokeWidth={1.5} size={props.fromCart ? 20 : 25} color={colors.hot_red} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  )
}

export default AddressCard
