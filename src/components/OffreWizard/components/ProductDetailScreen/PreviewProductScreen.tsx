/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, Image, ScrollView, Pressable } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AppButton from '@components/basic/buttons/app_button'
import { StoreDetailProps, TypeImage } from '@Types/global.types'
import styles from './style'
import CommentItem from '@components/CommentItem'
import { comments, reviewData } from './data'
import CommentStats from '@components/CommentStats'
import EntityInformation from '@components/EntityInformation'
import Swiper from 'react-native-swiper'
import { MessageSquareText, Truck, Banknote, Heart, Share2 } from 'lucide-react-native'
import React, { useState } from 'react'
import { ActivityIndicator } from 'react-native-paper'
import Config from 'react-native-config'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { t } from 'i18next'

const PreviewDetailScreen: React.FC<StoreDetailProps> = ({
  product,
  isOverview,
  handleOpenPublishBottomSheet,
  onPrevious,
  isLimitForSeller,
}: StoreDetailProps) => {
  const [star, setStar] = useState<boolean>(false)
  const disabled = false

  const handlePress = () => {
    setStar((prev) => !prev)
  }

  if (!product) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  const getIndexPrimary = () => {
    return (
      product?.pictures?.findIndex(
        (picture: any) => picture.type === TypeImage.PRIMARY_PICTURE
      ) || 0
    )
  }
  return (
    <View style={styles.fullContainer}>
      <ScrollView style={styles.mainContainer}>
        <View>
          <Swiper
            index={getIndexPrimary()}
            style={styles.wrapper}
            loop={false}
            dot={<View style={[styles.dot]} />}
            activeDot={<View style={[styles.dot, styles.selectedDot]} />}
          >
            {product?.pictures?.map((picture: any, index: number) => (
              <View key={picture.id} testID="index">
                <Image
                  source={{ uri: `${Config.BASE_URL}/${picture.path}` }}
                  style={styles.coverImg}
                />
              </View>
            ))}
          </Swiper>

          <View style={styles.heartContainer}>
            <Pressable disabled style={styles.badge} onPress={handlePress}>
              <Heart
                size={20}
                color={colors.disabled}
                strokeWidth={1}
                fill={star ? colors.notificationColor : 'none'}
              />
            </Pressable>
            <Pressable style={styles.badge}>
              <Share2 size={20} color={colors.disabled} strokeWidth={1} />
            </Pressable>
          </View>
        </View>
        <View style={styles.profileDetailContainer}>
          <EntityInformation
            title={product?.title}
            price={product?.price}
            shopName={product?.store?.name}
            disabled={true}
            info={product?.description}
            time={'3 ans'}
            store={product?.store}
            isStoreVerified={product?.isStoreVerified}
            type={2}
          />
        </View>
        <View style={styles.bottomSpacing} />

        {/* Info Container */}
        {/* <View style={styles.deliveryCardContainer}>
          <View style={styles.deliveryCard}>
            <Banknote size={20} color={colors.drak} />
            <Body.B12 text={'Paiement à la livraison'} />
          </View>
          <View style={styles.deliveryCard}>
            <Truck size={20} color={colors.drak} />
            <Body.B12 text={'À domicile en trois jours'} />
          </View>
        </View> */}
        {product?.delivery && (
          <>
            <View style={styles.bottomSpacing} />
            <View style={styles.deliveryCardContainer}>
              <View style={styles.deliveryCard}>
                <Banknote size={20} color={colors.drak} />
                <Body.B12 text={t('common.cash_delivrey')} />
              </View>

              <View style={styles.deliveryCard}>
                <Truck size={20} color={colors.drak} />
                <Body.B12
                  text={`${t('product.home_delivrey')} ${product.delivery} ${t('seller_offers.days')}`}
                />
              </View>
            </View>
          </>
        )}
        <View style={styles.bottomSpacing} />
        {!isOverview && (
          <View style={styles.ButtonContainer}>
            <Body.B12
              text={'Contacter le vendeur'}
              color={colors.goodBlack}
              fontWeight={'SemiBold'}
            />
            <AppButton
              icon={
                <MessageSquareText
                  size={20}
                  color={disabled ? colors.disabled : colors.primary}
                />
              }
              text={'Envoyer un message'}
              backgroundColor={colors.secondary}
              style={styles.Button}
              textStyle={styles.ButtonText}
            />
          </View>
        )}
        <View style={styles.bottomSpacing} />
        {!isOverview && (
          <View style={styles.ButtonContainer}>
            <Body.B12
              text={'Demander un devis'}
              color={colors.goodBlack}
              fontWeight={'SemiBold'}
            />
            <Body.B12 text={'Quantité minimum : 300 pièces.'} color={colors.drak} />
            <AppButton
              text={'Soumettez votre demande'}
              backgroundColor={colors.secondary}
              style={styles.Button}
              textStyle={styles.ButtonText}
            />
          </View>
        )}
        <View style={styles.bottomSpacing} />

        {/* Comments */}

        {!isOverview && (
          <View style={styles.commentTitle}>
            <Body.B14
              text={'Notes et Commentaires'}
              color={colors.goodBlack}
              fontWeight={'Bold'}
            />
          </View>
        )}
        {!disabled && !isOverview && (
          <>
            <CommentStats
              averageRating={0}
              total_evaluations={0}
              total_comments={0}
              reviewData={reviewData}
            />
            {comments.map((comment) => (
              <View key={comment.id}>
                <View style={{ marginBottom: 1 }} />
                <CommentItem
                  handleFlagComment={() => {}}
                  name={comment.name}
                  message={comment.message}
                  date={comment.date}
                  title={product?.product?.title}
                  rating={comment.rating}
                  reply={comment.reply}
                />
              </View>
            ))}
            {/* Footer */}
            <View style={styles.footerContainer}>
              <AppButton
                text={'Voir tous les commentaires'}
                backgroundColor={colors.secondary}
                style={styles.commentButton}
                textStyle={styles.commentButtonText}
              />
            </View>
          </>
        )}
        {isOverview && (
          <View style={{ marginTop: 10, width: '90%', marginHorizontal: '5%' }}>
            <PrimaryButton
              // disabled={dirty ? !isValid : true}
              onPress={handleOpenPublishBottomSheet}
              text={
                product.status === 'active' || isLimitForSeller
                  ? t('common.save')
                  : t('publish.btn1')
              }
            />
            <PrimaryButton
              style={{
                marginTop: 20,
                backgroundColor: 'white',
                borderColor: colors.mainColor,
                borderWidth: 1,
              }}
              textStyle={{ color: colors.mainColor }}
              // disabled={dirty ? !isValid : true}
              onPress={onPrevious}
              text={t('common.back')}
            />
          </View>
        )}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  )
}

export default PreviewDetailScreen
