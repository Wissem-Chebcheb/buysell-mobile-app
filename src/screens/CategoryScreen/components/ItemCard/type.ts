import BottomSheet from '@gorhom/bottom-sheet'
import { RefObject } from 'react'

export interface ParamCardProps {
  cardType: string
  navigation: any
  styles: any
  isGrid: boolean
  loggedin: boolean
  logoutBottomSheetRef: RefObject<BottomSheet>
}
export interface ItemCardProps extends ParamCardProps {
  item: any
  index: number
}
