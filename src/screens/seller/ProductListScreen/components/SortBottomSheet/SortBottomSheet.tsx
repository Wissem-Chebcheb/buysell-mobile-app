/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { SortBottomSheetProps } from '@Types/global.types'
import styles from './style'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { RadioButton } from 'react-native-paper'
import renderBackdrop from '@utils/bottomSheet'
import { t } from 'i18next'

const SortBottomSheet = ({
  bottomSheetRef,
  handleSheetChanges,
  snapPoints,
  onSort,
}: SortBottomSheetProps) => {
  const [checked, setChecked] = React.useState('first1')
  const handleSort = () => {
    if (checked == 'first1' || checked == 'first2') {
      onSort({ orderBy: 'createdAt', sortBy: checked == 'first1' ? 'ASC' : 'DESC' })
    } else if (checked == 'second1' || checked == 'second2') {
      onSort({ orderBy: 'views', sortBy: checked == 'second2' ? 'ASC' : 'DESC' })
    }
    bottomSheetRef?.current?.close()
  }
  return (
    <BottomSheet
      backdropComponent={renderBackdrop}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustPan"
      ref={bottomSheetRef}
      index={-1}
      onChange={handleSheetChanges}
      snapPoints={snapPoints}
      style={{ flex: 1 }}
    >
      <View style={styles.bottomSheetMain}>
        <View>
          <View style={styles.gap20}>
            <Body.B16 text={t('seller_offers.sort')} fontWeight={'Bold'} textAlign="center" />
          </View>
          <View style={{ width: '100%', height: 1, backgroundColor: colors.tagBorders }} />
        </View>
        <View style={{ paddingHorizontal: 16, gap: 10 }}>
          <Pressable
            onPress={() => setChecked('first1')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <RadioButton.Android
              color={colors.primary}
              value="first1"
              status={checked === 'first1' ? 'checked' : 'unchecked'}
              onPress={() => setChecked('first1')}
            />
            <Body.B16
              text={`${t('seller_offers.most_recent_publication_date')}`}
              fontWeight={checked == 'first1' ? 'Bold' : 'Regular'}
            />
          </Pressable>
          <Pressable
            onPress={() => setChecked('first2')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <RadioButton.Android
              color={colors.primary}
              value="first2"
              status={checked === 'first2' ? 'checked' : 'unchecked'}
              onPress={() => setChecked('first2')}
            />
            <Body.B16
              text={`${t('seller_offers.oldest_publication_date')}`}
              fontWeight={checked == 'first2' ? 'Bold' : 'Regular'}
            />
          </Pressable>
          <Pressable
            onPress={() => setChecked('second1')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <RadioButton.Android
              color={colors.primary}
              value="second1"
              status={checked === 'second1' ? 'checked' : 'unchecked'}
              onPress={() => setChecked('second1')}
            />
            <Body.B16
              text={`${t('seller_offers.highest_view_count')}`}
              fontWeight={checked == 'second1' ? 'Bold' : 'Regular'}
            />
          </Pressable>
          <Pressable
            onPress={() => setChecked('second2')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <RadioButton.Android
              color={colors.primary}
              value="second2"
              status={checked === 'second2' ? 'checked' : 'unchecked'}
              onPress={() => setChecked('second2')}
            />
            <Body.B16
              text={`${t('seller_offers.lowest_view_count')}`}
              fontWeight={checked == 'second2' ? 'Bold' : 'Regular'}
            />
          </Pressable>
        </View>
        <View style={styles.bottomSheetContent}>
          <PrimaryButton text={t('common.Confirmer')} onPress={handleSort} />
        </View>
      </View>
    </BottomSheet>
  )
}

export default SortBottomSheet
