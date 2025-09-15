import React, { useState, ReactNode } from 'react'
import { View, StyleSheet } from 'react-native'
import colors from '@config/colors'
import Body from '@components/Text/Body'
import BottomSheet from '@gorhom/bottom-sheet'
import CustomBottomSheet from '@components/CustomBottomSheet'

interface ModalProps {
  bottomSheetRef: React.RefObject<BottomSheet>
  children: ReactNode
  title: string
  snapPoints?: (string | number)[]
}

export const useModal = ({
  bottomSheetRef,
}: {
  bottomSheetRef: React.RefObject<BottomSheet>
}) => {
  const [ctx, setCtx] = useState(null)

  const openModal = (ctx?: any) => {
    setCtx(ctx)
    bottomSheetRef.current?.snapToIndex(0)
  }

  const closeModal = () => {
    bottomSheetRef.current?.close()
    setCtx(null)
  }

  return { openModal, closeModal, ctx }
}

const BaseModal = ({ bottomSheetRef, children, snapPoints = ['40%'], title }: ModalProps) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      style={styles.bottomSheetContainer}
    >
      <Body.B20 text={title} fontWeight="Bold" textAlign="center" />
      <View
        style={{ height: 1, marginVertical: 5, backgroundColor: colors.backgroundColor }}
      />
      <View style={styles.contentContainer}>{children}</View>
    </CustomBottomSheet>
  )
}

export default BaseModal

const styles = StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
})
