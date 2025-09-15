import ConfirmationEditBottomSheet from '@components/ConfirmationEditBottomSheet'
import { PropsConfirmationBottomSheet } from '@components/ConfirmationEditBottomSheet/ConfirmationEditBottomSheet'
import { t } from 'i18next'
import React, { FC } from 'react'

const ConfirmationEditSeller: FC<PropsConfirmationBottomSheet> = ({
  bottomSheetRef,
  closeModal,
  onConfirm,
  snapPoints,
}) => {
  return (
    <ConfirmationEditBottomSheet
      bottomSheetRef={bottomSheetRef}
      closeModal={closeModal}
      content={t('profile.seller_disabled_note')}
      onConfirm={onConfirm}
      snapPoints={snapPoints}
    />
  )
}

export default ConfirmationEditSeller
