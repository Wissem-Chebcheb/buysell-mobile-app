/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { DeleteConfirmationBottomSheetProps } from '@Types/global.types'
import DeleteConfirmationBottomSheet from '@components/DeleteConfirmationBottomSheet.tsx'
import { t } from 'i18next'

const DeleteAddressConfirmationBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  deleteMutation,
  deleteObjectLoading,
  deleteButtomSheetRef,
  objectId,
  refetch,
}: DeleteConfirmationBottomSheetProps) => {
  return (
    <DeleteConfirmationBottomSheet
      label={t('modal.address_label')}
      bottomSheetRef={bottomSheetRef}
      deleteButtomSheetRef={deleteButtomSheetRef}
      deleteMutation={deleteMutation}
      deleteObjectLoading={deleteObjectLoading}
      objectId={objectId}
      refetch={refetch}
      snapPoints={snapPoints}
    />
  )
}

export default DeleteAddressConfirmationBottomSheet
