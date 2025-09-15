import CustomBottomSheet from '@components/CustomBottomSheet'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import i18n from '@i18n/i18n.config'
import i18next, { t } from 'i18next'
import { ArrowRight, Flag, Heart, Store, X } from 'lucide-react-native'
import React, { FC } from 'react'
import { ActivityIndicator, TouchableOpacity, View } from 'react-native'

interface Props {
  bottomSheetRef: React.RefObject<BottomSheet> | null
  loadingFavorite: boolean
  navigateToProduct: () => void
  navigateToStore: () => void
  handleFavorite: () => Promise<void>
  bottomSheetFlag: React.RefObject<BottomSheet>
  isFavorited: boolean
}
const styleX = i18n.language === 'ar' ? { left: 20 } : { right: 20 }
const OptionReelBottomSheet: FC<Props> = ({
  bottomSheetRef,
  navigateToProduct,
  bottomSheetFlag,
  navigateToStore,
  handleFavorite,
  isFavorited,
  loadingFavorite,
}) => {
  return (
    <CustomBottomSheet
      bottomSheetRef={bottomSheetRef}
      snapPoints={['45%']}
      style={{ flex: 1 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'center', position: 'relative' }}>
        <TouchableOpacity
          style={{
            top: 0,
            position: 'absolute',
            ...styleX,
          }}
          onPress={() => bottomSheetRef?.current?.close()}
        >
          <X size={20} color={colors.goodDark} />
        </TouchableOpacity>
        <Body.B16 fontFamily="Inter" text={t('option_reel.title')} fontWeight="Bold" />
      </View>
      <View style={{ flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse' }}>
        <View style={{ flexDirection: 'column', gap: 10, padding: 10 }}>
          <TouchableOpacity
            style={{
              flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
              gap: 10,
              padding: 10,
            }}
            onPress={handleFavorite}
          >
            {!loadingFavorite ? (
              <Heart
                fill={isFavorited ? colors.hot_red : colors.white}
                color={isFavorited ? colors.hot_red : colors.goodBlack}
              />
            ) : (
              <ActivityIndicator color={colors.dividerColor} />
            )}
            <Body.B16 text={t('option_reel.btn1')} />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
              gap: 10,
              padding: 10,
            }}
            onPress={navigateToProduct}
          >
            <ArrowRight color={colors.goodBlack} />
            <Body.B16 text={t('option_reel.btn2')} />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
              gap: 10,
              padding: 10,
            }}
            onPress={navigateToStore}
          >
            <Store color={colors.goodBlack} />
            <Body.B16 text={t('option_reel.btn3')} />
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={{
              flexDirection: i18next.language !== 'ar' ? 'row' : 'row-reverse',
              gap: 10,
              padding: 10,
            }}
            onPress={() => bottomSheetFlag.current?.snapToIndex(0)}
          >
            <Flag color={colors.goodBlack} />
            <Body.B16 text={t('option_reel.btn4')} />
          </TouchableOpacity> */}
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default OptionReelBottomSheet
