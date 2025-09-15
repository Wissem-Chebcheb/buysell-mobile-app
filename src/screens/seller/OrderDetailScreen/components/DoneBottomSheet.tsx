/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { CartBottomSheetProps } from '@Types/global.types'
import { View, Image } from 'react-native'
import ShoppingCartLogo from '@assets/png/boxcompleted.png'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const DoneBottomSheet = ({ bottomSheetRef, snapPoints }: CartBottomSheetProps) => {
  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
        }}
      >
        <View
          style={{
            gap: 15,
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 40,
          }}
        >
          <Image source={ShoppingCartLogo} />

          <Body.B20
            text={t('order.done_desc')}
            color={colors.black}
            textAlign={'center'}
            fontWeight={'Bold'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('order.done_btn')}
            onPress={() => {
              // navigation.navigate('Orders')
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default DoneBottomSheet
