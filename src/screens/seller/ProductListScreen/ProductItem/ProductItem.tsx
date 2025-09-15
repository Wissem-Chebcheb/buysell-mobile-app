/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { Dispatch, SetStateAction } from 'react'
import { View, Image, TouchableOpacity } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import EmptyImg from '@assets/png/empty.png'
import { useEnableProductMutation } from '@services/redux/features/product/productApi'
import { CircleHelp, EllipsisVertical } from 'lucide-react-native'
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu'
import Config from 'react-native-config'
import { calculReductionPart, formatName, formatPrice } from '@utils/format'
import { t } from 'i18next'
import styles from '../style'
import BottomSheet from '@gorhom/bottom-sheet'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import PromoBadge from '@components/PromoBadge'
import Toast from 'react-native-toast-message'
import { IconButton, Tooltip } from 'react-native-paper'
import RejectReasonDialog from '@components/RejectReasonDialog'

const ProductItem = ({
  id,
  title,
  price,
  discount,
  date,
  vue,
  createdBy,
  status,
  bottomSheetRef,
  statusBottomSheetRef,
  setSelectedProductId,
  pictures,
  navigation,
  hasActiveOrders,
  rejectionReason,
  navigateToEditProduct,
}: {
  id: string
  title: string
  price: string
  discount: string
  date: string
  vue: number
  createdBy: { firstName: string; lastName: string }
  status: string
  bottomSheetRef: React.RefObject<BottomSheet>
  statusBottomSheetRef: React.RefObject<BottomSheet>
  setSelectedProductId: Dispatch<SetStateAction<string | undefined>>
  pictures: any
  navigation: NavigationProp<ParamListBase>
  hasActiveOrders?: boolean
  rejectionReason?: string
  navigateToEditProduct: (id: string) => void
}) => {
  const [enableProductMutation] = useEnableProductMutation()

  const typeText = (() => {
    switch (status) {
      case 'pending':
        return t('seller_offers.pending')
      case 'active':
        return t('seller_offers.actif')
      case 'disabled':
        return t('seller_offers.disabled')
      case 'draft':
        return t('seller_offers.draft')
      default:
        return t('seller_offers.rejected')
    }
  })()

  const typeColor = (() => {
    switch (status) {
      case 'pending':
        return '#FF8900'
      case 'active':
        return '#00A4A4'
      case 'disabled':
        return colors.drak
      case 'draft':
        return colors.drak
      default:
        return colors.notificationColor
    }
  })()
  const handleEditProduct = () => {
    if (hasActiveOrders) {
      Toast.show({
        text1: t('seller_offers.active_orders'),
        type: 'error',
        visibilityTime: 4000,
      })
      return
    }

    navigateToEditProduct(id)
    // navigation.navigate('EditProduct', { id: id })
  }
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('ProductSellerDetail', { id: id })}
    >
      <View style={styles.infoContainer}>
        <View style={styles.content}>
          <Image
            source={pictures ? { uri: `${Config.BASE_URL}/${pictures}` } : EmptyImg}
            style={styles.img}
          />

          <View style={styles.contentContainer}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 4 }}>
              <Body.B12
                text={title}
                fontWeight={'Bold'}
                color={colors.goodBlack}
                numberOfLines={1}
              />
              {+discount > 0 && (
                <PromoBadge
                  percentage={calculReductionPart(+price, +discount)}
                  isLeft
                  style={{ position: 'relative', top: 0, left: 0 }}
                />
              )}
            </View>
            <Body.B12 text={date} color={colors.drak} numberOfLines={1} />
            <View style={{ flexDirection: 'row', columnGap: 5 }}>
              {+discount > 0 && (
                <Body.B12
                  text={`${formatPrice(+discount)} ${t('common.DA')}`}
                  color={colors.goodBlack}
                  fontWeight="SemiBold"
                />
              )}

              <Body.B12
                text={`${formatPrice(+price)} ${t('common.DA')}`}
                color={colors.goodBlack}
                style={{ textDecorationLine: +discount > 0 ? 'line-through' : 'none' }}
              />
            </View>
            <Body.B12
              text={`${vue} ${vue > 1 ? t('common.Vues') : t('common.Vue')}`}
              color={colors.drak}
              numberOfLines={1}
            />
          </View>
        </View>

        <Menu style={{ alignItems: 'flex-end' }}>
          <MenuTrigger style={styles.menuContainer}>
            <EllipsisVertical size={20} color={colors.disabled} />
          </MenuTrigger>
          <MenuOptions
            customStyles={optionStyles}
            optionsContainerStyle={{
              marginTop: 35,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.tagBorders,
            }}
          >
            <MenuOption onSelect={() => navigation.navigate('ViewOffre', { productId: id })}>
              <Body.B14 text={t('seller_offers.view')} />
            </MenuOption>
            <MenuOption onSelect={handleEditProduct}>
              <Body.B14 text={t('seller_offers.edit')} />
            </MenuOption>
            <View style={{ height: 1, width: '100%', backgroundColor: colors.tagBorders }} />
            <MenuOption
              onSelect={() => {
                if (hasActiveOrders) {
                  Toast.show({
                    text1: t('seller_offers.active_orders'),
                    type: 'error',
                    visibilityTime: 4000,
                  })
                  return
                }
                if (status === 'active') {
                  setSelectedProductId(id)
                  statusBottomSheetRef.current?.snapToIndex(0)
                } else enableProductMutation({ id: id }).unwrap()
              }}
              disabled={!['active', 'disabled'].includes(status)}
            >
              <Body.B14
                text={
                  status === 'disabled'
                    ? t('seller_offers.actif')
                    : t('seller_offers.disactivate')
                }
                color={
                  !['active', 'disabled'].includes(status) ? colors.disabled : colors.drak
                }
              />
            </MenuOption>
            <View style={{ height: 1, width: '100%', backgroundColor: colors.tagBorders }} />
            <MenuOption
              onSelect={() => {
                setSelectedProductId(id)
                bottomSheetRef.current?.snapToIndex(0)
              }}
            >
              <Body.B14 text={t('seller_offers.remove')} color={colors.notificationColor} />
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.owner}>
          <Body.B12
            text={formatName(createdBy?.firstName + ' ' + createdBy?.lastName)}
            color={colors.goodBlack}
          />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 5 }}>
          {/* {rejectionReason && (
            <Tooltip
              theme={{ colors: { primary: 'green', onSurface: colors.tagBorders } }}
              enterTouchDelay={0}
              leaveTouchDelay={1500}
              title={rejectionReason}
            >
              <CircleHelp onPress={() => {}} size={24} color={colors.notificationColor} />
            </Tooltip>
          )} */}
          {rejectionReason && <RejectReasonDialog text={rejectionReason} />}
          <View style={[styles.actionButton, { borderColor: typeColor }]}>
            <Body.B12 text={typeText} color={typeColor} />
          </View>
          {/* { && (
          
          )} */}
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default ProductItem

export const optionStyles = {
  optionTouchable: {
    // underlayColor: 'red',
    activeOpacity: 40,
  },
  optionWrapper: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  optionText: {
    color: 'black',
  },
}
