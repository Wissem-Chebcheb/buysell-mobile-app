/* eslint-disable @typescript-eslint/no-explicit-any */
import EmptyProduct from '@assets/png/noproduct.png'
import AppText from '@components/basic/app_text'
import AppButton from '@components/basic/buttons/app_button'
import AppDropDownSelect from '@components/basic/inputs/app_drop_down_select'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import CommentItem from '@components/CommentItem'
import CommentMenu from '@components/CommentMenu'
import CommentStats from '@components/CommentStats'
import CustomImageModal from '@components/CustomImageModal'
import EntityInformation from '@components/EntityInformation'
import FilterBottomSheet from '@components/FilterBottomSheet'
import { FlagBottomSheet } from '@components/FlagBottomSheet/FlagBottomSheet'
import ProductCard from '@components/ProductCard'
import PromoBadge from '@components/PromoBadge'
import QuantityContainer from '@components/QuantityContainer'
import RatingBadge from '@components/RatingBadge'
import SearchHeader from '@components/SearchHeader'
import ShareBottomSheet from '@components/ShareBottomSheet'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import BottomSheet from '@gorhom/bottom-sheet'
import i18n from '@i18n/i18n.config'
import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import EditComment from '@screens/EditComment'
import { resetSearch } from '@services/redux/features/filter/filterSlice'
import { StoreDetailProps } from '@Types/global.types'
import { CommunesRes, WilayasRes } from '@Types/wilaya.types'
import { calculReductionPart, formatPrice } from '@utils/format'
import { checkAuthAndRedirect, formatDate } from '@utils/general'
import i18next, { t } from 'i18next'
import { Heart, MapPin, MessageSquareText, ShoppingCart } from 'lucide-react-native'
import React, { RefObject } from 'react'
import { ActivityIndicator, Animated, Image, Pressable, ScrollView, View } from 'react-native'
import Config from 'react-native-config'
import Swiper from 'react-native-swiper'
import Ionicons from 'react-native-vector-icons/Ionicons'
import ConfirmationBasketDialog from './components/ConfirmationBasketDialog'
import MediaModal from './components/MediaModal'
import useProductDetailPresenter from './ProductDetailScreen.presenter'
import styles from './style'

export const renderSimilarProducts = ({
  item,
  navigation,
  productId,
  loggedin,
  logoutBottomSheetRef,
}: {
  item: any
  navigation: NativeStackNavigationProp<ParamListBase>
  productId: string
  loggedin: boolean
  logoutBottomSheetRef: RefObject<BottomSheet> | null
}) => {
  return item?.id !== productId ? (
    <View style={{ width: 185 }}>
      <ProductCard
        id={item?.id}
        logo={
          item?.picturePath
            ? {
                uri: `${Config.BASE_URL}/${item?.picturePath}`,
              }
            : EmptyProduct
        }
        title={item.title}
        logoutBottomSheetRef={logoutBottomSheetRef}
        storeName={item.sellerName}
        price={item.price}
        discount={item.discount}
        rating={item.averageRating}
        percentage={
          item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0
        }
        totalRatings={item.reviewCount}
        type={2}
        isFavorited={item.favoritedByUser}
        navigation={navigation}
        loggedin={loggedin}
        onPress={() =>
          navigation.push('ProductDetail', {
            productId: item.id,
            categoryCode: item.categoryCode,
          })
        }
      />
    </View>
  ) : (
    <></>
  )
}

const ProductDetailScreen: React.FC<StoreDetailProps> = ({
  navigation,
  route,
}: StoreDetailProps) => {
  const {
    snapPoints,
    addOfferToCartMutation,
    addOfferToCartIsLoading,
    product,
    amount,
    setAmount,
    star,
    data,
    handlePress,
    disabled,
    isOwner,
    picture,
    isVisible,
    setIsVisible,
    imageIndex,
    setImageIndex,
    contactSeller,
    reviews,
    bottomSheetRef,
    filterSnapPoints,
    loggedin,
    loadingFavoriteProduct,
    labelComments,
    handleAuthorComment,
    bottomSheetGuest,
    FlagbottomSheetRef,
    flagsnapPoints,
    productReviewsLoading,
    checked,
    setChecked,
    logoutBottomSheetRef,
    handleFlagComment,
    userId,
    alertVisible,
    CommentbottomSheetRef,
    snapPointsComment,
    hideAlert,
    showAlert,
    actionComment,
    replyEdit,
    setReplyEdit,
    refetchEdit,
    actionMenu,
    deleteReview,
    deleteReviewLoading,
    setPage,
    scrollViewRef,
    refetchPage,
    handleCommentEdit,
    commentEdit,
    inputCommentEditRef,
    handleEdit,
    loadingUpdateReview,
    sharedBottomSheetRef,
    wilayaDropdownRef,
    communeDropdownRef,
    wilayasData,
    communesData,
    selectedWilaya,
    selectedCommune,
    setSelectedWilaya,
    setSelectedCommune,
    homePrice,
    stopdeskPrice,
    deliveryPriceLoading,
    pictures,
    handleMediaPress,
    scaleAnim,
    imageList,
    onNavigation,
    dispatch,
    closeModaBasket,
    openModaBasket,
    visibleModalBasket,
  } = useProductDetailPresenter({ navigation, route })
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
  const isLangAr = i18n.language === 'ar'
  return (
    <>
      <View style={styles.fullContainer}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.mainContainer}
          automaticallyAdjustKeyboardInsets
        >
          {/* Start of Header*/}
          <View style={{ backgroundColor: 'white', zIndex: 10 }}>
            <SearchHeader
              detailProduct={true}
              onNavigation={onNavigation}
              bottomSheetRef={bottomSheetRef}
              navigation={navigation}
            />
          </View>
          {/* End of Header*/}
          <View key="index0">
            <Swiper
              style={styles.wrapper}
              loop={false}
              disableScrollViewPanResponder
              dot={<View style={[styles.dot]} />}
              activeDot={<View style={[styles.dot, styles.selectedDot]} />}
              onIndexChanged={(index) => setImageIndex(index)}
              index={imageIndex}
            >
              {pictures && pictures.length > 0 ? (
                pictures?.map((picture: any, index: number) => (
                  <Pressable
                    onPress={() => {
                      handleMediaPress(picture)
                      if (picture?.type === 'image') {
                        setIsVisible('image')
                        return
                      }
                      setIsVisible('video')
                    }}
                    key={index}
                    style={styles.imageSection}
                    testID="index"
                    onMoveShouldSetResponderCapture={() => true}
                  >
                    {picture?.type === 'video' && (
                      <Animated.View
                        style={[
                          styles.playIcon,
                          {
                            transform: [{ scale: scaleAnim }],
                          },
                        ]}
                      >
                        <Ionicons
                          name="play"
                          style={{
                            fontSize: 42,
                            color: 'rgba(224, 222, 222,1)',
                          }}
                        />
                      </Animated.View>
                    )}
                    <Image
                      source={{
                        uri: picture.uri,
                      }}
                      style={styles.coverImg}
                    />
                  </Pressable>
                ))
              ) : (
                <Image source={EmptyProduct} style={styles.coverImg} />
              )}
            </Swiper>
            <View style={styles.heartContainer}>
              <Pressable style={styles.badge} onPress={handlePress}>
                {loadingFavoriteProduct ? (
                  <ActivityIndicator size={20} color={colors.disabled} />
                ) : (
                  <Heart
                    size={20}
                    color={star ? 'none' : colors.disabled}
                    strokeWidth={1}
                    fill={star ? colors.notificationColor : 'none'}
                  />
                )}
              </Pressable>
              {/* <Pressable style={styles.badge} onPress={handleOpenSharedModal}>
                <Share2 size={20} color={colors.disabled} strokeWidth={1} />
              </Pressable> */}
            </View>
            <RatingBadge
              rating={reviews?.averageRating}
              totalRatings={reviews?.totalCount}
              isRight={true}
            />
            {product?.discount > 0 && (
              <PromoBadge
                percentage={calculReductionPart(+product?.price, +product?.discount)}
                isLeft
              />
            )}
          </View>
          <View style={styles.profileDetailContainer}>
            <EntityInformation
              navigation={navigation}
              id={product?.id}
              title={product?.title}
              disabled={disabled}
              isStoreVerified={product?.isStoreVerified}
              info={product?.description}
              time={'3 ans'}
              type={2}
              store={product.store}
              price={product?.price}
              discount={product?.discount}
              shopName={product?.store?.name}
              totalViews={product?.totalViews}
              totalLikes={product?.totalLikes}
              Liked={data?.likedByUser}
            />
          </View>

          {/* Info Container */}
          {/* {product?.delivery && (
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
          )} */}
          <View style={styles.bottomSpacing} />
          {product?.deliveryMode && product.deliveryMode !== 'none' && (
            <>
              <View style={styles.DeliveryContainer}>
                <Body.B12
                  textAlign={i18n.language === 'ar' ? 'right' : 'left'}
                  text={t('delivery.choose_delivery_location')}
                  color={colors.goodBlack}
                  fontWeight={'SemiBold'}
                />

                <AppDropDownSelect
                  ref={wilayaDropdownRef}
                  data={wilayasData}
                  onSelect={(selectedItem: WilayasRes) => {
                    selectedItem.id === selectedWilaya
                      ? setSelectedWilaya(undefined)
                      : setSelectedWilaya(selectedItem.id)
                  }}
                  buttonTextAfterSelection={(selectedItem: WilayasRes) => {
                    return isLangAr ? selectedItem.nameAr : selectedItem.name
                  }}
                  rowTextForSelection={(item: WilayasRes) => {
                    return isLangAr ? item.nameAr : item.name
                  }}
                  renderCustomizedButtonChild={(_selectedItem, _index) => (
                    <AppButton
                      text={
                        isLangAr
                          ? wilayasData?.find(
                              (wilaya: WilayasRes) => wilaya.id === selectedWilaya
                            )?.nameAr ?? t('common.wilaya')
                          : wilayasData?.find(
                              (wilaya: WilayasRes) => wilaya.id === selectedWilaya
                            )?.name ?? t('common.wilaya')
                      }
                      style={{
                        ...styles.dropdownCustomButtonStyle,
                      }}
                      textStyle={[
                        styles.dropdownCustomButtonTextStyle,
                        _selectedItem && { color: colors.goodDark },
                      ]}
                      onPress={() => {
                        wilayaDropdownRef.current?.openDropdown()
                      }}
                      icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                    />
                  )}
                />
                <AppDropDownSelect
                  ref={communeDropdownRef}
                  data={communesData}
                  disabled={!selectedWilaya}
                  onSelect={(selectedItem: CommunesRes) => {
                    selectedItem.id === selectedCommune
                      ? setSelectedCommune(undefined)
                      : setSelectedCommune(selectedItem.id)
                  }}
                  buttonTextAfterSelection={(selectedItem: CommunesRes) => {
                    return isLangAr ? selectedItem.nameAr : selectedItem.name
                  }}
                  rowTextForSelection={(item: CommunesRes) => {
                    return isLangAr ? item.nameAr : item.name
                  }}
                  renderCustomizedButtonChild={(_selectedItem, _index) => (
                    <AppButton
                      text={
                        isLangAr
                          ? communesData?.find(
                              (commune: CommunesRes) => commune.id === selectedCommune
                            )?.nameAr ?? t('common.city')
                          : communesData?.find(
                              (commune: CommunesRes) => commune.id === selectedCommune
                            )?.name ?? t('common.city')
                      }
                      style={{
                        ...styles.dropdownCustomButtonStyle,
                      }}
                      textStyle={[
                        styles.dropdownCustomButtonTextStyle,
                        _selectedItem && { color: colors.goodDark },
                      ]}
                      onPress={() => {
                        selectedWilaya && communeDropdownRef.current?.openDropdown()
                      }}
                      icon={<MapPin size={25} color={colors.inputPlaceHolder} />}
                    />
                  )}
                />
                <View>
                  <View
                    style={{
                      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
                      alignItems: 'center',
                      columnGap: 5,
                    }}
                  >
                    <Body.B10
                      text={`${t('delivery.home_delivery')} :`}
                      color={colors.goodBlack}
                      fontWeight={'SemiBold'}
                    />
                    {deliveryPriceLoading && !homePrice ? (
                      <ActivityIndicator color={colors.primary} />
                    ) : (
                      <Body.B12
                        text={homePrice ? formatPrice(+homePrice) : '--'}
                        color={colors.goodBlack}
                      />
                    )}

                    <Body.B12 text={t('common.DA')} color={colors.goodBlack} />
                  </View>
                  <View
                    style={{
                      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
                      alignItems: 'center',
                      columnGap: 5,
                    }}
                  >
                    <Body.B10
                      text={`${t('delivery.pickup_point')} :`}
                      color={colors.goodBlack}
                      fontWeight={'SemiBold'}
                    />
                    {deliveryPriceLoading && !stopdeskPrice ? (
                      <ActivityIndicator color={colors.primary} />
                    ) : (
                      <Body.B12
                        text={stopdeskPrice ? formatPrice(+stopdeskPrice) : '--'}
                        color={colors.goodBlack}
                      />
                    )}

                    <Body.B12 text={t('common.DA')} color={colors.goodBlack} />
                  </View>
                </View>
              </View>
              <View style={styles.bottomSpacing} />
            </>
          )}
          {/* Delivery Price */}

          {/* Contact Store */}
          <View style={styles.ButtonContainer}>
            <Body.B12
              textAlign={i18n.language === 'ar' ? 'right' : 'left'}
              text={t('common.contact_seller')}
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
              text={t('contact.send_message')}
              backgroundColor={colors.secondary}
              style={styles.Button}
              textStyle={styles.ButtonText}
              onPress={() => contactSeller()}
            />
          </View>
          {/* {product?.receipt && (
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
          )} */}
          <View style={styles.bottomSpacing} />

          {/* Comments */}

          <View style={styles.commentTitle}>
            <Body.B14 text={t('product.notes')} color={colors.goodBlack} fontWeight={'Bold'} />
          </View>
          {!disabled && (
            <>
              <CommentStats
                averageRating={reviews?.averageRating || 0}
                total_evaluations={reviews?.totalCount}
                total_comments={reviews?.totalComments}
                reviewData={reviews?.ratingCounts}
              />
              {reviews?.reviews?.map((comment: any) => (
                <View key={comment.id}>
                  <View style={{ marginBottom: 1 }} />
                  <CommentItem
                    updatedClient={comment?.updatedByClient}
                    isCreator={userId === comment?.user?.id}
                    user={comment?.user}
                    refetchEdit={refetchEdit}
                    handleActionMenu={() => {
                      actionMenu(comment)
                      handleCommentEdit(comment.description)
                    }}
                    actionComment={actionComment}
                    refetchPage={refetchPage}
                    replyEdit={replyEdit}
                    scrollViewRef={scrollViewRef}
                    setPage={setPage}
                    id={comment?.id}
                    isSeller={isOwner}
                    name={comment?.user?.lastName + ' ' + comment?.user?.firstName}
                    message={comment.description}
                    date={comment?.createdAt && comment.createdAt !== 'NaN' ? formatDate(comment?.createdAt, i18next.language) : t('common.just_now')}
                    title={product?.store?.name}
                    rating={comment?.rating}
                    handleFlagComment={handleFlagComment}
                    reply={comment?.reply}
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
          {/* <View style={styles.bottomSpacing} />
          <View style={styles.topSection}>
            <TopContentSection
              disabled={disabled}
              title={t('product.similar')}
              data={productData?.products}
              renderItem={({ item }: { item: ProductItem }) =>
                renderSimilarProducts({
                  item,
                  navigation,
                  productId,
                  loggedin,
                  logoutBottomSheetRef: bottomSheetGuest,
                })
              }
              navigation={navigation}
            />
          </View> */}

          {/* <ImageView
            images={[imageList?.[imageIndex]]}
            imageIndex={imageIndex}
            visible={isVisible === 'image'}
            backgroundColor="rgba(0, 0, 0, 0.5)"
            presentationStyle="overFullScreen"
            onImageIndexChange={(index) => setImageIndex(index)}
            keyExtractor={(item, idx) => idx.toString()}
            onRequestClose={() => setIsVisible(null)}
            // FooterComponent={() => (
            //   <View>
            //     <Body.B13
            //       style={{ color: colors.white }}
            //       text={`${imageIndex + 1} / ${imageList.length}`}
            //       textAlign="center"
            //     />
            //   </View>
            // )}
          /> */}

          <CustomImageModal
            isVisible={isVisible === 'image'}
            images={imageList}
            imageIndex={imageIndex}
            onclose={() => setIsVisible(null)}
            onImageIndexChange={(index) => setImageIndex(index)}
          />
        </ScrollView>
        {!replyEdit ? (
          <View style={styles.bottomWrapper}>
            <View style={{ gap: 10 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <QuantityContainer amount={amount} setAmount={setAmount} />
                <Body.B12
                  text={
                    `${t('common.prix')} ` +
                    formatPrice(
                      (product?.discount > 0 ? product?.discount : product?.price) * amount
                    ) +
                    ` ${t('common.DA')}`
                  }
                  color={colors.goodBlack}
                />
              </View>
            </View>
            <AppButton
              loading={addOfferToCartIsLoading}
              onPress={async () => {
                const isAuth = checkAuthAndRedirect(bottomSheetGuest, loggedin)
                if (!isAuth) return
                const result = await addOfferToCartMutation({
                  id: product?.id,
                  amount: amount,
                }).unwrap()
                if (result) {
                  openModaBasket()
                }
              }}
              icon={<ShoppingCart size={20} color={colors.white} />}
              text={t('product.add_to_cart')}
              backgroundColor={colors.secondary}
              style={styles.connectButton}
              textStyle={styles.connectButtonText}
            />
          </View>
        ) : (
          <EditComment
            currentComment={actionComment?.description ?? ''}
            inputRef={inputCommentEditRef}
            handleValue={handleCommentEdit}
            value={commentEdit}
            handleEdit={handleEdit}
            loading={loadingUpdateReview}
          />
        )}

        <FilterBottomSheet
          bottomSheetRef={bottomSheetRef}
          snapPoints={filterSnapPoints}
          navigation={navigation}
        />
        <BottomGuest
          snapPoints={snapPoints}
          bottomSheetRef={bottomSheetGuest}
          navigation={navigation}
        />
      </View>

      {/* <Modal
        visible={isVisible === 'image'}
        transparent
        animationType="fade"
        onRequestClose={() => setIsVisible(null)}
        presentationStyle="overFullScreen"
      >
    

        {/* Viewer */}

      {/* </Modal> */}
      <FlagBottomSheet
        bottomSheetRef={FlagbottomSheetRef}
        checked={checked}
        setChecked={setChecked}
        snapPoints={flagsnapPoints}
      />
      <BottomGuest
        snapPoints={snapPoints}
        navigation={navigation}
        params={route.params}
        bottomSheetRef={logoutBottomSheetRef}
      />
      <CommentMenu
        scrollViewRef={scrollViewRef}
        commentInputRef={inputCommentEditRef}
        actionComment={actionComment}
        alertVisible={alertVisible}
        bottomSheetRef={CommentbottomSheetRef}
        deleteLoading={deleteReviewLoading}
        handleFlagComment={handleFlagComment}
        hideAlert={hideAlert}
        setReplyEdit={setReplyEdit}
        showAlert={showAlert}
        snapPoints={snapPointsComment}
        onDelete={deleteReview}
        isCreator={userId === actionComment?.user?.uid}
      />
      <ShareBottomSheet bottomSheetRef={sharedBottomSheetRef} />
      <MediaModal
        visible={isVisible === 'video'}
        onClose={() => setIsVisible(null)}
        offerId={product?.id}
      />
      <ConfirmationBasketDialog
        visible={visibleModalBasket}
        onClose={closeModaBasket}
        onViewCart={() => {
          dispatch(resetSearch())
          navigation.navigate('Cart')
          closeModaBasket()
        }}
      />
    </>
  )
}

export default ProductDetailScreen
