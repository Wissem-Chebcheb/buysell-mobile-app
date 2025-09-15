import PrimaryButton from '@components/basic/buttons/primary_button'
import CustomBottomSheet from '@components/CustomBottomSheet'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import { t } from 'i18next'
import { TriangleAlert } from 'lucide-react-native'
import React, { FC } from 'react'
import { StyleSheet } from 'react-native'
import { Text } from 'react-native'
import { View } from 'react-native'
export interface PropsConfirmationBottomSheet {
  bottomSheetRef: React.RefObject<BottomSheet>
  closeModal: () => void
  onConfirm: () => void
  snapPoints?: string[]
  content: string
}
const ConfirmationEditBottomSheet: FC<PropsConfirmationBottomSheet> = ({
  bottomSheetRef,
  closeModal,
  content,
  onConfirm,
  snapPoints,
}) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={snapPoints ? snapPoints : ['65%']}
      closeModal={closeModal}
    >
      <View style={styles.container}>
        <View style={{ gap: 10 }}>
          <TriangleAlert color={colors.warning} size={66} style={{ alignSelf: 'center' }} />
          <Text style={styles.warningText}>{content}</Text>
        </View>
        <View style={{ gap: 10, marginTop: 15 }}>
          <PrimaryButton onPress={onConfirm} text={t('common.Confirmer')} />
          <PrimaryButton
            onPress={closeModal}
            text={t('delivery.cancel')}
            style={{ backgroundColor: '#fff', borderColor: colors.mainColor, borderWidth: 1 }}
            textStyle={{ color: colors.mainColor }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}
const styles = StyleSheet.create({
  container: {
    padding: 12,
    flex: 1,
    borderRadius: 8,
    marginVertical: 10,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  warningTitle: {
    fontWeight: 'bold',
    fontSize: 22,
    color: colors.goodBlack,
    marginBottom: 4,
    textAlign: 'center',
  },
  warningText: {
    fontSize: 16,
    color: colors.goodBlack,
    textAlign: 'center',
    lineHeight: 28,
  },
})
export default ConfirmationEditBottomSheet
