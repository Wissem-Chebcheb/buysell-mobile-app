/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { CartBottomSheetProps } from '@Types/global.types'
import { View } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import LottieView from 'lottie-react-native'
import SuccessFulAnimation from '@toSvg/successfulAnimation.json'
import { t } from 'i18next'
import CustomBottomSheet from '@components/CustomBottomSheet'

const SuccessBottomSheet = ({ bottomSheetRef, snapPoints }: CartBottomSheetProps) => {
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
          }}
        >
          <LottieView
            style={{ width: 250, height: 200 }}
            source={SuccessFulAnimation}
            autoPlay
            loop={false}
            speed={0.6}
          />

          <Body.B20
            text={t('order.review_desc')}
            color={colors.black}
            textAlign={'center'}
            fontWeight={'Bold'}
          />
        </View>
        <View style={{ width: '100%', gap: 15 }}>
          <PrimaryButton
            text={t('order.done_btn')}
            onPress={() => {
              bottomSheetRef?.current?.close()
            }}
          />
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default SuccessBottomSheet
