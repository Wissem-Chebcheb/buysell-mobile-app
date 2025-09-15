/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { DeleteConfirmationBottomSheetProps } from '@Types/global.types'
import DeleteConfirmationBottomSheet from '@components/DeleteConfirmationBottomSheet.tsx'
import { t } from 'i18next'

const DeleteFileConfirmationBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  deleteMutation,
  deleteObjectLoading,
  deleteButtomSheetRef,
  objectId,
  refetch,
  onRemove,
}: DeleteConfirmationBottomSheetProps) => {
  return (
    <DeleteConfirmationBottomSheet
      label={t('alerts.delete_file')}
      bottomSheetRef={bottomSheetRef}
      deleteButtomSheetRef={deleteButtomSheetRef}
      deleteMutation={deleteMutation}
      deleteObjectLoading={deleteObjectLoading}
      objectId={objectId}
      refetch={refetch}
      snapPoints={snapPoints}
      onRemove={onRemove}
    />
  )
}

export default DeleteFileConfirmationBottomSheet
