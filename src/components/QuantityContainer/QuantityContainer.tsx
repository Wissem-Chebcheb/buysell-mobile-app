/* eslint-disable @typescript-eslint/no-explicit-any */
import colors from '@config/colors'
import { Minus, Plus } from 'lucide-react-native'
import { useEffect, useState } from 'react'
import { TextInput, TouchableOpacity, View } from 'react-native'
import styles from './style'
import { QuantityContainerProps } from '@Types/cart.types'

const QuantityContainer = ({
  amount,
  setAmount,
  id,
  updateAmountToOfferMutation,
}: QuantityContainerProps) => {
  const [value, setValue] = useState<string>(amount + '')

  const incrementQuantity = () => {
    setValue((prevAmount) => parseInt(prevAmount) + 1 + '')
    setAmount((prevAmount) => prevAmount + 1)
    updateAmountToOfferMutation &&
      id &&
      updateAmountToOfferMutation({ id, amount: parseInt(value) + 1 })
  }

  const decrementQuantity = () => {
    setValue((prevAmount) => Math.max(1, parseInt(prevAmount) - 1) + '')
    setAmount((prevAmount) => Math.max(1, prevAmount - 1))
    updateAmountToOfferMutation &&
      amount > 1 &&
      id &&
      updateAmountToOfferMutation({ id, amount: Math.max(1, parseInt(value) - 1) })
  }

  const changeQuantity = () => {
    setAmount(parseInt(value))
    updateAmountToOfferMutation &&
      id &&
      updateAmountToOfferMutation({ id, amount: parseInt(value) })
  }

  const handleText = (value: string) => {
    const parsedValue = parseInt(value)

    let newValue
    if (parsedValue < 1) {
      newValue = '1'
    } else if (parsedValue > 99) {
      newValue = '99'
    } else {
      newValue = value
    }

    setValue(newValue)
  }

  const submitEditing = () => {
    if (value == '') {
      setValue(amount + '')
    } else setAmount(parseInt(value))
    changeQuantity()
  }

  useEffect(() => {
    setValue(amount + '')
  }, [amount])

  return (
    <View style={styles.qtyContainer}>
      <TouchableOpacity style={styles.qtyBtnMin} onPress={decrementQuantity}>
        <Minus size={20} color={colors.drak} />
      </TouchableOpacity>
      <TextInput
        onEndEditing={submitEditing}
        onChangeText={handleText}
        keyboardType={'numeric'}
        value={value + ''}
        style={styles.input}
      />

      <TouchableOpacity style={styles.qtyBtnPlus} onPress={incrementQuantity}>
        <Plus size={20} color={colors.white} fill={colors.primary} />
      </TouchableOpacity>
    </View>
  )
}

export default QuantityContainer
