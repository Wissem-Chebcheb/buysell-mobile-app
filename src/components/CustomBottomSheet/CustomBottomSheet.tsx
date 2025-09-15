import BottomSheet from '@gorhom/bottom-sheet'
import { SnapPoints } from '@Types/global.types'
import renderBackdrop from '@utils/bottomSheet'
import React, { FC, ReactNode, useEffect, useState } from 'react'
import { BackHandler, StyleProp, ViewStyle } from 'react-native'
interface Props {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  snapPoints: SnapPoints
  style?: StyleProp<ViewStyle>
  children: ReactNode
  closeModal?: () => void
}
const CustomBottomSheet: FC<Props> = ({
  bottomSheetRef,
  snapPoints,
  style,
  closeModal,
  children,
}) => {
  const [isSheetVisible, setIsSheetVisible] = useState(false)
  useEffect(() => {
    const backAction = () => {
      if (isSheetVisible) {
        bottomSheetRef?.current?.close()
        return true
      }
      return false
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)

    return () => backHandler.remove()
  }, [isSheetVisible])
  return (
    <BottomSheet
      backdropComponent={renderBackdrop}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustPan"
      ref={bottomSheetRef}
      index={-1}
      style={style ? style : { flex: 1 }}
      snapPoints={snapPoints}
      onChange={(index) => {
        setIsSheetVisible(index > -1)
      }}
      onClose={closeModal}
    >
      {children}
    </BottomSheet>
  )
}

export default CustomBottomSheet
