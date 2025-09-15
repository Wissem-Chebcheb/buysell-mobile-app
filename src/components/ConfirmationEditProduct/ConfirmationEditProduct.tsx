import ConfirmationEditBottomSheet from '@components/ConfirmationEditBottomSheet'
import BottomSheet from '@gorhom/bottom-sheet'
import { t } from 'i18next'
import React, { FC } from 'react'

interface Props {
  bottomSheetRef: React.RefObject<BottomSheet>
  content?: string
  navigation: any
  productSelected: string | null
}
const ConfirmationEditProduct: FC<Props> = ({
  bottomSheetRef,
  navigation,
  productSelected,
}) => {
  return (
    <ConfirmationEditBottomSheet
      bottomSheetRef={bottomSheetRef}
      closeModal={() => bottomSheetRef.current?.close()}
      content={t('product.offerEdit')}
      onConfirm={() => {
        bottomSheetRef.current?.close()
        navigation.navigate('EditProduct', { id: productSelected })
      }}
    />
  )
}

export default ConfirmationEditProduct
