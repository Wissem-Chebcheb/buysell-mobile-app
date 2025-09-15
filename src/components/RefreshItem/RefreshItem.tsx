import colors from '@config/colors'
import React, { FC } from 'react'
import { RefreshControl } from 'react-native'

interface RefereshProps {
  loading: boolean
  onRefresh: () => void
}
const RefreshItem: FC<RefereshProps> = ({ loading, onRefresh }) => {
  return (
    <RefreshControl
      refreshing={loading}
      onRefresh={onRefresh}
      colors={[colors.mainColor]}
      tintColor={colors.mainColor}
    />
  )
}

export default RefreshItem
