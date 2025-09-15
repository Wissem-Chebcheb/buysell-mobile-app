import React, { useState, ReactNode } from 'react'
import { View, StyleSheet } from 'react-native'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

interface ConfirmDialogProps {
  bottomSheetRef: React.RefObject<BottomSheet>
  onConfirm: () => void
  onClose: () => void
  title?: string
  text?: string
  snapPoints?: (string | number)[]
  btnConfirmTxt?: string
  btnCloseTxt?: string
  Icon?: ReactNode
  isLoading?: boolean
  redConfirm?: boolean
}

export const useConfirmDialog = ({
  bottomSheetRef,
}: {
  bottomSheetRef: React.RefObject<BottomSheet>
}) => {
  const [ctx, setCtx] = useState(null)

  const openDialog = (ctx?: any) => {
    setCtx(ctx)
    bottomSheetRef.current?.snapToIndex(0)
  }

  const closeDialog = () => {
    bottomSheetRef.current?.close()
    setCtx(null)
  }

  return { openDialog, closeDialog, ctx }
}

const BaseConfirmDialog = ({
  bottomSheetRef,
  onClose,
  onConfirm,
  snapPoints = ['40%'],
  btnConfirmTxt,
  btnCloseTxt,
  title,
  text,
  Icon,
  isLoading = false,
  redConfirm = false,
}: ConfirmDialogProps) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints}
      style={styles.bottomSheetContainer}
    >
      <View style={styles.contentContainer}>
        {Icon && <View>{Icon}</View>}
        <Body.B20
          text={title ?? t('common.confirmation')}
          fontWeight="Bold"
          textAlign="center"
        />
        <Body.B16
          text={text ?? t('common.please_confirm_to_proceed')}
          color={colors.drak}
          style={{ paddingVertical: 6 }}
          textAlign="center"
        />
        <View style={styles.buttonContainer}>
          <AppButton
            text={btnConfirmTxt ?? t('common.confirm')}
            style={redConfirm ? styles.outlineRedButton : styles.primaryButton}
            textStyle={redConfirm && styles.outlineRedButtonText}
            loading={isLoading}
            onPress={() => {
              onConfirm()
              onClose()
            }}
          />
          <AppButton
            text={btnCloseTxt ?? t('common.Cancel')}
            style={redConfirm ? styles.primaryButton : styles.outlineButton}
            textStyle={!redConfirm && styles.outlineButtonText}
            onPress={() => {
              onClose()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default BaseConfirmDialog

const styles = StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
    marginTop: 20,
  },
  primaryButton: {
    borderRadius: 12,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  outlineButton: {
    borderRadius: 12,
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  outlineButtonText: {
    color: colors.primary,
  },
  outlineRedButton: {
    borderRadius: 12,
    borderColor: colors.eliminatedRed,
    borderWidth: 1,
    padding: 10,
  },
  outlineRedButtonText: {
    color: colors.eliminatedRed,
  },
})
