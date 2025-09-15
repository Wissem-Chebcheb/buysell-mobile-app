import { SkeletonPlaceholderComponent } from '@components/TopContentSection/TopContentSection'
import React from 'react'
import { View } from 'react-native'

const BuilderLoading = () => {
  return (
    <>
      <View style={{ flex: 1, flexDirection: 'column', gap: 15 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <SkeletonPlaceholderComponent />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <SkeletonPlaceholderComponent />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <SkeletonPlaceholderComponent />
        </View>
      </View>
    </>
  )
}

export default BuilderLoading
