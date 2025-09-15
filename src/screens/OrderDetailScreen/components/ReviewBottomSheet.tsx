/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { ReviewBottomSheetProps } from '@Types/global.types'
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { ProgressBar } from 'react-native-paper'
import { Rating } from 'react-native-ratings'
import { Trash2 } from 'lucide-react-native'
import { Asset } from 'react-native-image-picker'
import AppTextInput from '@components/basic/inputs/app_text_input'
import { Controller, useForm } from 'react-hook-form'
import { ScrollView } from 'react-native-gesture-handler'
import { t } from 'i18next'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Toast from 'react-native-toast-message'
import { logError } from '@utils/firebase'
import CustomBottomSheet from '@components/CustomBottomSheet'

const schema = yup
  .object({
    description: yup.string().optional(),
  })
  .required()
export interface RatingProps {
  description: string
  rating: string
}
interface ProductRatingProps extends RatingProps {
  productId?: string
}
interface SellerRatingProps extends RatingProps {
  storeId?: string
}
const Header = ({ progress }: { progress: number }) => {
  return (
    <View style={{ width: '100%', alignItems: 'center', gap: 15 }}>
      <Body.B16
        text={progress === 0.5 ? 'Évaluez ce Produit' : 'Évaluez ce Vendeur'}
        color={colors.goodBlack}
        fontWeight={'Bold'}
      />
      <View style={{ width: '100%', height: 1, backgroundColor: colors.backgroundColor }} />
    </View>
  )
}
//  sellerId is storeId in current because now sellerId have only storeId
const ReviewBottomSheet = ({
  bottomSheetRef,
  snapPoints,
  storeName,
  title,
  quantity,
  productImage,
  storeImage,
  productId,
  sellerId,
  location,
  successBottomSheetRef,
  reviewUserOrderMutation,
  orderId,
  reviewOrderIsLoading,
}: ReviewBottomSheetProps) => {
  const [rating, setRating] = useState<string>('1')
  const [progress, setProgress] = useState(0.5)
  const [assets, setAssets] = useState<any[]>([])
  const [ratingProduct, setRatingProduct] = useState<ProductRatingProps>({
    description: '',
    rating,
    productId,
  })
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data: any) => {
    if (progress == 0.5) {
      setRatingProduct({
        description: data.description === '' ? undefined : data.description,
        rating: rating,
        productId,
      })
      setProgress(1)
      setRating('1')
      reset({
        description: '',
      })
    } else {
      const ratingseller: SellerRatingProps = {
        description: data.description === '' ? undefined : data.description,
        rating: rating,
        storeId: sellerId,
      }
      const dataRating = [ratingProduct, ratingseller]
      await reviewUserOrderMutation({ id: orderId, data: dataRating })
        .unwrap()
        .catch((error) => {
          logError(error)
          Toast.show({
            type: 'error',
            text1: t('order.rate_error'),
            visibilityTime: 4000,
          })
        })
      bottomSheetRef?.current?.close()
      successBottomSheetRef?.current?.snapToIndex(0)
      return data.description
    }
  }
  const removeImage = (assets: Asset[], indexToRemove: number) => {
    const newAssets = [...assets]
    if (indexToRemove >= 0 && indexToRemove < newAssets.length) {
      newAssets.splice(indexToRemove, 1)
    }
    setAssets(newAssets)
  }

  return (
    <CustomBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapPoints}>
      <View
        style={{
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingBottom: 20,
          flex: 1,
        }}
      >
        <Header progress={progress} />
        <View style={{ width: '100%', justifyContent: 'space-between', flex: 1 }}>
          <View style={styles.progressBarContainer}>
            <ProgressBar
              progress={progress}
              color={colors.goodGreen}
              style={styles.progressBarStyle}
              fillStyle={styles.progressBarFillStyle}
              visible={true}
            />
          </View>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={styles.content}>
              <View
                style={{
                  flex: 1,
                  gap: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={progress == 0.5 ? productImage : storeImage}
                  style={{ width: 100, height: 100, borderRadius: 6 }}
                />

                <Body.B14
                  text={progress == 0.5 ? title : storeName}
                  color={colors.black}
                  textAlign={'center'}
                  fontWeight={'Bold'}
                />
                <Body.B14
                  text={progress == 0.5 ? quantity + ' article' : location}
                  color={colors.disabled}
                  textAlign={'center'}
                />
              </View>
              <View
                style={{
                  flex: 1,
                  gap: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Body.B14
                  text={t('order.review_title')}
                  color={colors.black}
                  textAlign={'center'}
                  fontWeight={'Bold'}
                />
                <Rating
                  startingValue={parseInt(rating)}
                  ratingCount={5}
                  imageSize={40}
                  ratingColor={colors.primary}
                  type="custom"
                  tintColor={colors.white}
                  ratingBackgroundColor={colors.disabled}
                  onFinishRating={(rating: string) => setRating(rating)}
                />
              </View>
              <View
                style={{
                  width: '100%',
                  flex: 1,
                  gap: 10,
                  alignItems: 'flex-start',
                }}
              >
                <View style={{ width: '100%' }}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <AppTextInput
                        textAlignVertical="top"
                        containerStyle={
                          errors?.description ? { borderColor: colors.notificationColor } : {}
                        }
                        error={
                          errors.description?.message ? errors.description.message : undefined
                        }
                        onChangeText={(value) => onChange(value)}
                        value={value}
                        multiline={true}
                        numberOfLines={5}
                        inputProps={{
                          placeholder: t('order.rate_seller'),
                          placeholderTextColor: colors.goodBlack,
                        }}
                      />
                    )}
                    name="description"
                    rules={{ required: false }}
                  />
                </View>
                <View style={{ flexDirection: 'row', gap: 5 }}>
                  {assets?.map((value: Asset, index: number) => (
                    <View
                      key={index}
                      style={{
                        borderRadius: 50,
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: 72,
                        backgroundColor: colors.white,
                        width: 72,
                        borderColor: colors.inputPlaceHolder,
                      }}
                    >
                      <Image
                        src={value.uri}
                        style={{ flex: 1, width: '100%', height: 'auto', borderRadius: 50 }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImage(assets, index)}
                        style={{
                          backgroundColor: colors.notificationColor,
                          position: 'absolute',
                          top: -4,
                          right: -5,
                          borderRadius: 20,
                          padding: 5,
                        }}
                      >
                        <Trash2 color={colors.white} size={18} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={{ width: '100%', gap: 15 }}>
            <PrimaryButton
              loading={reviewOrderIsLoading}
              disabled={reviewOrderIsLoading}
              text={progress == 0.5 ? t('order.rate_product') : t('order.rate_seller')}
              onPress={handleSubmit(onSubmit)}
            />
          </View>
        </View>
      </View>
    </CustomBottomSheet>
  )
}

export default ReviewBottomSheet

const styles = StyleSheet.create({
  backButton: {
    borderColor: colors.primary,
    borderWidth: 1,
    padding: 10,
  },
  backButtonText: {
    color: colors.primary,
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
  progressBarContainer: {
    gap: 15,
    width: '100%',
    paddingVertical: 20,
    zIndex: 5,
  },
  progressBarStyle: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#D9D9D9',
  },
  progressBarFillStyle: {},
  content: {
    paddingVertical: 20,
    width: '100%',
    flex: 1,

    gap: 5,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
})
