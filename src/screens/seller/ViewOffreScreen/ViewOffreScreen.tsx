/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  View,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AppButton from '@components/basic/buttons/app_button'
import { StoreDetailProps } from '@Types/global.types'
import styles from './style'
import CommentItem from '@components/CommentItem'
import CommentStats from '@components/CommentStats'
import EntityInformation from '@components/EntityInformation'
import Swiper from 'react-native-swiper'
import RatingBadge from '@components/RatingBadge'
import { Truck, Banknote, Share2 } from 'lucide-react-native'
import React from 'react'
import Config from 'react-native-config'
import { timeAgo } from '@utils/format'
import FilterBottomSheet from '@components/FilterBottomSheet'
import useViewOffreScreenPresenter from './ViewOffreScreen.presenter'
import { FlagBottomSheet } from '@components/FlagBottomSheet/FlagBottomSheet'
import CommentMenu from '@components/CommentMenu'
import ShareBottomSheet from '@components/ShareBottomSheet'
import { t } from 'i18next'
import i18n from '@i18n/i18n.config'
import AppText from '@components/basic/app_text'
import CustomImageModal from '@components/CustomImageModal'

const ProductDetailScreen: React.FC<StoreDetailProps> = ({
  navigation,
  route,
}: StoreDetailProps) => {
  const {
    product,
    data,
    disabled,
    reviews,
    picture,
    images,
    isVisible,
    setIsVisible,
    bottomSheetRef,
    filterSnapPoints,
    FlagbottomSheetRef,
    checked,
    setChecked,
    handleFlagComment,
    flagsnapPoints,
    labelComments,
    productReviewsLoading,
    handleAuthorComment,
    setPage,
    refetch,
    deleteLoading,
    deleteCommentSeller,
    CommentbottomSheetRef,
    snapPointsComment,
    alertVisible,
    hideAlert,
    showAlert,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    scrollViewRef,
    actionMenu,
    handleShared,
    sharedBottomRef,
  } = useViewOffreScreenPresenter({ navigation, route })

  if (!product) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.primary} size={50} />
      </View>
    )
  }
  return (
    <>
      <View style={styles.fullContainer}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.mainContainer}
          automaticallyAdjustKeyboardInsets
        >
          <TouchableOpacity onPress={() => setIsVisible(true)}>
            <Swiper
              style={styles.wrapper}
              loop={false}
              dot={<View style={[styles.dot]} />}
              activeDot={<View style={[styles.dot, styles.selectedDot]} />}
            >
              {product?.pictures?.map((picture: any, index: number) => (
                <View key={picture?.id} testID="index">
                  <Image
                    source={{
                      uri: `${Config.BASE_URL}/${picture.path}`,
                    }}
                    style={styles.coverImg}
                  />
                </View>
              ))}
            </Swiper>

            <View style={styles.heartContainer}>
              <Pressable style={styles.badge} onPress={handleShared}>
                <Share2 size={20} color={colors.disabled} strokeWidth={1} />
              </Pressable>
            </View>
            <RatingBadge rating={0} totalRatings={0} isRight={true} />
          </TouchableOpacity>
          <View style={styles.profileDetailContainer}>
            <EntityInformation
              navigation={navigation}
              id={product?.id}
              title={product?.title}
              disabled={disabled}
              info={product?.description}
              time={'3 ans'}
              type={2}
              store={product?.store ? product.store : product.artisan}
              price={product?.price}
              shopName={product?.store ? product?.store?.name : product?.artisan?.tradeMark}
              totalViews={product?.totalViews}
              totalLikes={product?.totalLikes}
              isStoreVerified={product?.isStoreVerified}
              Liked={data?.likedByUser}
            />
          </View>

          {/* Info Container */}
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
          {product?.receipt && (
            <>
              <View style={styles.bottomSpacing} />
              <View style={styles.ButtonContainer}>
                <Body.B12
                  text={t('product.request')}
                  color={colors.goodBlack}
                  textAlign={i18n.language === 'ar' ? 'right' : 'left'}
                  fontWeight={'SemiBold'}
                />
                <Body.B12
                  textAlign={i18n.language === 'ar' ? 'right' : 'left'}
                  text={`${t('product.request_cond')} ` + product?.receipt}
                  color={colors.drak}
                />
                <AppButton
                  text={t('product.request_submit')}
                  backgroundColor={colors.secondary}
                  style={styles.Button}
                  textStyle={styles.ButtonText}
                />
              </View>
            </>
          )}
          <View style={styles.bottomSpacing} />

          {/* Comments */}

          <View style={styles.commentTitle}>
            <Body.B14 text={t('product.notes')} color={colors.goodBlack} fontWeight={'Bold'} />
          </View>
          {!disabled && (
            <>
              <CommentStats
                averageRating={reviews?.averageRating}
                total_evaluations={reviews?.totalCount ?? ''}
                total_comments={reviews?.totalComments ?? ''}
                reviewData={reviews?.ratingCounts ?? ''}
              />
              {reviews?.reviews?.map((comment: any) => (
                <View key={comment.id}>
                  <View style={{ marginBottom: 1 }} />
                  <CommentItem
                    updatedClient={comment?.updatedByClient}
                    updatedSeller={comment?.updatedBySeller}
                    refetchEdit={refetchEdit}
                    actionComment={actionComment}
                    replyEdit={replyEdit}
                    scrollViewRef={scrollViewRef}
                    id={comment?.id}
                    isSeller={true}
                    isCreator={true}
                    // isSeller={supplierId == sellerId}
                    name={comment?.user?.lastName + ' ' + comment?.user?.firstName}
                    message={comment.description}
                    setPage={setPage}
                    refetchPage={refetch}
                    date={timeAgo(comment?.createdAt)}
                    title={product?.store?.name}
                    rating={comment?.rating}
                    reply={comment?.reply}
                    handleActionMenu={() => actionMenu(comment)}
                    handleFlagComment={handleFlagComment}
                    picture={{
                      uri: `${Config.BASE_URL}/${picture}`,
                    }}
                  />
                </View>
              ))}
              {/* Footer */}

              {!reviews?.reviews && (
                <AppText
                  text={t('common.no_comment')}
                  style={{
                    zIndex: 20,
                    paddingVertical: 30,
                    textAlign: 'center',
                    color: colors.goodBlack,
                    fontSize: 14,
                  }}
                />
              )}
              {labelComments && reviews?.reviews?.length > 0 && (
                <View style={styles.footerContainer}>
                  <AppButton
                    loading={productReviewsLoading}
                    onPress={handleAuthorComment}
                    disabled={reviews?.reviews?.length == 0}
                    text={labelComments}
                    backgroundColor={colors.secondary}
                    style={[
                      styles.commentButton,
                      productReviewsLoading
                        ? { backgroundColor: colors.disabled, opacity: 0.7 }
                        : {},
                    ]}
                    textStyle={[
                      styles.commentButtonText,
                      productReviewsLoading ? { color: colors.white } : {},
                    ]}
                  />
                </View>
              )}
            </>
          )}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </View>
      <FilterBottomSheet
        bottomSheetRef={bottomSheetRef}
        snapPoints={filterSnapPoints}
        navigation={navigation}
      />
      <FlagBottomSheet
        snapPoints={flagsnapPoints}
        bottomSheetRef={FlagbottomSheetRef}
        checked={checked}
        setChecked={setChecked}
      />

      <CustomImageModal
        imageIndex={0}
        images={images}
        isVisible={isVisible}
        onclose={() => setIsVisible(false)}
      />

      <CommentMenu
        scrollViewRef={scrollViewRef}
        isCreator
        isSeller={true}
        actionComment={actionComment}
        handleFlagComment={handleFlagComment}
        alertVisible={alertVisible}
        bottomSheetRef={CommentbottomSheetRef}
        deleteLoading={deleteLoading}
        hideAlert={hideAlert}
        onDelete={deleteCommentSeller}
        setReplyEdit={setReplyEdit}
        showAlert={showAlert}
        snapPoints={snapPointsComment}
      />
      <ShareBottomSheet bottomSheetRef={sharedBottomRef} />
    </>
  )
}

export default ProductDetailScreen
