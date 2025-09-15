import { BottomSheetBackdrop, BottomSheetBackdropProps } from '@gorhom/bottom-sheet'
import { StyleSheet } from 'react-native'

const renderBackdrop = (props: BottomSheetBackdropProps) => (
  <BottomSheetBackdrop
    {...props}
    opacity={0.5}
    enableTouchThrough={false}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
    style={[{ backgroundColor: 'rgba(0, 0, 0, 1)' }, StyleSheet.absoluteFillObject]}
  />
)

export default renderBackdrop
