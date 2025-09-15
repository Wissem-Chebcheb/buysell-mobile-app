import React from 'react'
import { CartBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image } from 'react-native'
import ShoppingCartLogo from '@assets/png/boxcompleted.png'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const DoneBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  reviewBottomSheetRef,
}: CartBottomSheetProps) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View style={styles.main}>
        <View style={styles.content}>
          <Image source={ShoppingCartLogo} />

          <Body.B20
            text={t('order.done_desc')}
            color={colors.black}
            textAlign={'center'}
            fontWeight={'Bold'}
          />
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            text={t('order.done_btn')}
            onPress={() => {
              bottomSheetRef?.current?.close()
              reviewBottomSheetRef?.current?.snapToIndex(0)
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default DoneBottomSheet

const styles = StyleSheet.create({
  bottomSheet: {
    flex: 1,
  },
  main: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  content: {
    gap: 15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
})
