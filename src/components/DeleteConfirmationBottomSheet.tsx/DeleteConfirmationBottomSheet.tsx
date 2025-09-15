/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { DeleteConfirmationBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const DeleteConfirmationBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  deleteMutation,
  deleteObjectLoading,
  deleteButtomSheetRef,
  objectId,
  refetch,
  label,
  onRemove,
}: DeleteConfirmationBottomSheetProps) => {
  return (
    <CustomBottomSheet snapPoints={snapPoints} bottomSheetRef={bottomSheetRef}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 20,
        }}
      >
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 10,
          }}
        >
          <Body.B16
            text={label ?? ''}
            color={colors.drak}
            textAlign={'center'}
            style={{ fontWeight: 'bold' }}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('cart.remove')}
            style={styles.confirmDeleteButton}
            textStyle={styles.confirmDeleteButtonText}
            loading={deleteObjectLoading}
            onPress={async () => {
              if (onRemove) {
                return onRemove()
              }
              await deleteMutation({ id: objectId }).unwrap()
              await refetch()
              bottomSheetRef?.current?.close()
              deleteButtomSheetRef?.current?.snapToIndex(0)
            }}
          />

          <AppButton
            text={t('common.Cancel')}
            style={styles.backButton}
            textStyle={styles.backButtonText}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default DeleteConfirmationBottomSheet

const styles = StyleSheet.create({
  backButton: {
    backgroundColor: colors.primary,
  },
  backButtonText: {
    color: colors.white,
  },
  confirmDeleteButton: {
    backgroundColor: colors.white,
    borderColor: colors.hot_red,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  confirmDeleteButtonText: {
    color: colors.hot_red,
  },

  bottomSheetContainer: {
    flex: 1,
    gap: 30,
    width: '100%',
  },
  gap20: {
    gap: 20,
  },
  gap10: {
    gap: 10,
  },
})
