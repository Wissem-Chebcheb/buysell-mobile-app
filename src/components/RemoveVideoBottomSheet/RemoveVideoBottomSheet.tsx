/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { RefObject } from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import { StyleSheet, View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import AppButton from '@components/basic/buttons/app_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const RemoveVideoBottomSheet = ({
  bottomSheetRef,
  onRemove,
  loading,
}: {
  bottomSheetRef: RefObject<BottomSheet>
  onRemove: any
  loading: boolean
}) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={['38%']}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
        }}
      >
        <Body.B16
          text={t('remove_video.title')}
          color={colors.goodBlack}
          fontWeight={'Bold'}
        />
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Body.B16 text={t('remove_video.msg')} color={colors.black} textAlign={'center'} />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('remove_video.btn1')}
            loading={loading}
            style={{ backgroundColor: colors.notificationColor }}
            onPress={async () => onRemove()}
          />
          <AppButton
            text={t('remove_video.btn2')}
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

export default RemoveVideoBottomSheet

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.mainColor,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.mainColor,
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
