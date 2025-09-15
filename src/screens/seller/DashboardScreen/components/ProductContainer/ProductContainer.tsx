/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, ActivityIndicator, FlatList, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import Alert from '@assets/png/alert.png'
import AppButton from '@components/basic/buttons/app_button'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import styles from '../../style'
import { renderProducts } from '../../renders/renders'
import i18next, { t } from 'i18next'
import { Plus } from 'lucide-react-native'

const ProductContainer = ({
  products,
  loading,
  navigation,
  seller,
}: {
  products: any
  loading: boolean
  navigation: any
  seller?: any
}) => {
  const handleAddOffre = () => {
    // if (sellerTransactions.includes(seller?.status)) {
    navigation.navigate('AddOffer')
    // } else {
    //   Toast.show({
    //     type: 'error',
    //     text1: t('seller_offers.denied_transactions'),
    //     visibilityTime: 1000,
    //   })
    // }
  }
  return (
    <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
      <View
        style={{
          flexDirection: i18next.language == 'ar' ? 'row-reverse' : 'row',
          justifyContent: 'space-between',
        }}
      >
        <Body.B16
          text={t('dashboard.vue_offer')}
          color={colors.goodBlack}
          fontWeight={'Bold'}
        />
        <TouchableOpacity onPress={() => navigation.navigate('ProductList')}>
          <Body.B12
            text={t('common.see_all')}
            color={colors.purpleColor}
            fontWeight={'Bold'}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          backgroundColor: colors.backgroundColor,
          paddingTop: 10,
        }}
      >
        {renderContent({ products, loading, navigation, handleAddOffre })}
      </View>
    </View>
  )
}

function renderContent({
  products,
  loading,
  navigation,
  handleAddOffre,
}: {
  products: any
  loading: boolean
  navigation: any
  seller?: any
  handleAddOffre: () => void
}) {
  if (loading) {
    return <ActivityIndicator color={colors.primary} />
  }

  if (products?.length > 0) {
    return (
      <FlatList
        data={products}
        renderItem={({ item, index }: { item: any; index: number }) =>
          renderProducts({ index, item, navigation })
        }
        keyExtractor={(item) => item.id}
        horizontal
        scrollEnabled={products.length > 1}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[{ gap: 10 }, products.length < 2 && styles.centerSingleItem]}
      />
    )
  } else {
    return (
      <View style={{ alignItems: 'center', padding: 15, gap: 15 }}>
        <Image source={Alert} style={{ width: 60, height: 60 }} />
        <Body.B14
          text={t('dashboard.no_offers')}
          color={colors.disabled}
          textAlign={'center'}
        />
        <AppButton
          icon={<Plus size={20} color={colors.primary} />}
          onPress={handleAddOffre}
          text={t('dashboard.new_offer')}
          style={{
            borderColor: colors.primary,
            borderWidth: 1,
          }}
          textStyle={{
            color: colors.primary,
            fontFamily: 'Inter-Bold',
            fontSize: 14,
            lineHeight: 20,
          }}
        />
      </View>
    )
  }
}

export default ProductContainer
