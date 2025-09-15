import React from 'react'
import { View, Image } from 'react-native'
import { tipsData } from '../data'
import { TipBottomSheetProps } from '@Types/global.types'
import styles from './style'
import Body from '@components/Text/Body'
import AppButton from '@components/basic/buttons/app_button'
import colors from '@config/colors'
import { t } from 'i18next'
import i18n from '@i18n/i18n.config'
import { FlatList } from 'react-native-gesture-handler'
import CustomBottomSheet from '@components/CustomBottomSheet'

const TipBottomSheet = ({ bottomSheetRef, snapPoints }: TipBottomSheetProps) => (
  <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
    <View style={styles.bottomSheetMain}>
      <View style={styles.gap20}>
        <Body.B16 text={t('hint.take_great_photos')} fontWeight={'Bold'} textAlign="center" />
        <View style={styles.divider} />
      </View>
      <View style={styles.bottomSheetContent}>
        <FlatList
          data={tipsData}
          horizontal={true}
          showsHorizontalScrollIndicator={true}
          keyExtractor={(item) => item.id}
          inverted={i18n.language == 'ar'}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.imgContainer}>
              <View>
                <Image source={item.imageSource} style={styles.contentImg} />
              </View>
              <Body.B16 color={colors.drak} text={item.title} fontWeight={'Bold'} />
              <Body.B12 color={colors.goodBlack} text={item.description} />
            </View>
          )}
        />
      </View>
      <View style={{ paddingHorizontal: 23 }}>
        <AppButton
          text={t('hint.understood')}
          style={styles.outlineButton}
          textStyle={styles.outlineButtonText}
          onPress={() => bottomSheetRef?.current?.close()}
        />
      </View>
    </View>
  </CustomBottomSheet>
)

export default TipBottomSheet
