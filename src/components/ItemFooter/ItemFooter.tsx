import colors from '@config/colors'
import React from 'react'
import { ActivityIndicator, View } from 'react-native'

const ItemFooter = ({
  isLoading,
  isFetching,
}: {
  isLoading: boolean
  isFetching: boolean
}) => {
  if (isLoading || isFetching) {
    return (
      <View style={{ padding: 20 }}>
        <ActivityIndicator size="small" color={colors.mainColor} />
      </View>
    )
  } else {
    return null
  }
}

export default ItemFooter
