/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, Image, ScrollView, FlatList } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AppButton from '@components/basic/buttons/app_button'
import cover from '@assets/png/blankCover.png'
import TopContentSection from '@components/TopContentSection'
import { StoreDetailProps, ProductItem } from '@Types/global.types'
import ProductCard from '@components/ProductCard'
import InfoBox from '@components/InfoBox'
import styles from './style'
import CommentItem from '@components/CommentItem'
import CommentStats from '@components/CommentStats'
import EntityInformation from '@components/EntityInformation'
import ProfileImgContainer from './components/ProfileImgContainer'
import BadgesContainer from './components/BadgesContainer'
import SearchHeader from '@components/SearchHeader'
import { RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { useGetStoreByIdQuery } from '@services/redux/features/enterprise/enterpriseApi'
import { useGetTopStoreOffersInfiniteQuery } from '@services/redux/features/product/productApi'
import Config from 'react-native-config'
import { calculReductionPart, timeAgo } from '@utils/format'
import EmptyImg from '@assets/png/empty.png'
import { NavigationProp, ParamListBase } from '@react-navigation/native'
import { useSetSellerFavoriteMutation } from '@services/redux/features/user/userApi'
import { useAppSelector } from '@services/redux/hooks'
import EmptyProduct from '@assets/png/noproduct.png'
import StoreSkeleton from './StoreDetailScreen.skeleton'
import FilterBottomSheet from '@components/FilterBottomSheet'
import { useStoreDetailScreenPresenter } from './StoreDetailScreen.presenter'
import BottomGuest from '@components/BottomGuest/BottomGuest'
import BottomSheet from '@gorhom/bottom-sheet'
import { FlagBottomSheet } from '@components/FlagBottomSheet/FlagBottomSheet'
import CommentMenu from '@components/CommentMenu'
import EditComment from '@screens/EditComment'
import ShareBottomSheet from '@components/ShareBottomSheet'
import i18next, { t } from 'i18next'
import AppText from '@components/basic/app_text'
import { formatDate } from '@utils/general'

const renderProducts = ({
  item,
  sellerName,
  navigation,
  loggedin,
  logoutBottomSheetRef,
}: {
  item: any
  sellerName: string
  navigation: NavigationProp<ParamListBase>
  loggedin: boolean
  logoutBottomSheetRef: RefObject<BottomSheet>
}) => (
  <View style={{ width: 170 }}>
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
      isStoreVerified={item?.isStoreVerified}
      storeName={sellerName}
      price={item.price}
      discount={item.discount}
      percentage={item?.discount > 0 ? calculReductionPart(+item?.price, +item?.discount) : 0}
      rating={item?.averageRating ?? 0}
      totalRatings={item?.reviewCount ?? 0}
      navigation={navigation}
      loggedin={loggedin}
      seller_type={item.type}
      isFavorited={item.favoritedByUser}
      type={2}
      logoutBottomSheetRef={logoutBottomSheetRef}
      onPress={() =>
        navigation.navigate('ProductDetail', {
          productId: item.id,
        })
      }
    />
  </View>
)

const StoreDetailScreen: React.FC<StoreDetailProps> = ({
  navigation,
  route,
}: StoreDetailProps) => {
  const disabled = false
  const { id, type } = route.params as { id: string; type: string }
  const {
    bottomSheetRef,
    filterSnapPoints,
    loggedin,
    bottomLogout,
    snapPoints,
    FlagbottomSheetRef,
    setChecked,
    checked,
    handleFlagComment,
    flagsnapPoints,
    labelComments,
    sellerReviewsLoading,
    handleAuthorComment,
    reviews,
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
    loadingReviews,
    handleCommentEdit,
    commentEdit,
    inputCommentEditRef,
    handleEdit,
    loadingUpdateReview,
    ShareBottomSheetRef,
    onReportStore,
    onCloseReportStore,
    reportStore,
  } = useStoreDetailScreenPresenter({ storeId: id })
  const [seller, setSeller] = useState<any>()
  const [star, setStar] = useState<boolean>(false)
  const { data } = useGetStoreByIdQuery({ id: id }, { refetchOnMountOrArgChange: true })

  const { data: productRes, isLoading: productIsLoading } = useGetTopStoreOffersInfiniteQuery(
    { storeId: id, limit: 6 },
    { refetchOnMountOrArgChange: true, skip: !id }
  )
  // Combine les pages de résultats
  const productData = useMemo(() => productRes?.pages[0], [productRes])
  const guestSheetRef = useRef<BottomSheet>(null)
  const userState = useAppSelector((state) => state.user)
  const isSeller = userState.data?.seller
  const storeId = isSeller?.stores[0].id

  useEffect(() => {
    if (data) {
      setSeller(data)
      setStar(data.favoritedByUser)
    }
  }, [data, id])
  const [setFavoriteSellerMutation, { isLoading: loadingFavoriteSeller }] =
    useSetSellerFavoriteMutation()

  const info_data = [
    {
      key: '1',
      title: t('common.rating_store'),
      value: reviews?.averageRating ?? 0,
      rating: true,
    },
    { key: '2', title: t('common.count_products'), value: productData?.totalCount ?? 0 },
    { key: '3', title: t('common.sale_products'), value: productData?.soldOffers ?? 0 },
  ]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderItem = ({ item }: { item: any }) => (
    <InfoBox title={item.title} value={item.value} disabled={disabled} rating={item.rating} />
  )
  if (!seller) {
    return <StoreSkeleton navigation={navigation} />
  }
  const handleNavigate = () => {
    navigation?.navigate('TopStoreProduct', {
      storeId: id,
      storeName: seller?.name,
    })
  }

  return (
    <>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        style={styles.mainContainer}
        ref={scrollViewRef}
      >
        {/* Start of Header*/}
        <View style={{ backgroundColor: 'white', zIndex: 10 }}>
          <SearchHeader bottomSheetRef={bottomSheetRef} navigation={navigation} />
        </View>
        {/* End of Header*/}
        <View style={styles.profileDetailContainer}>
          <View>
            <Image
              source={
                seller?.coverPath ? { uri: `${Config.BASE_URL}/${seller?.coverPath}` } : cover
              }
              resizeMode="cover"
              style={styles.coverImg}
            />
            <ProfileImgContainer
              isStoreVerified={seller?.isStoreVerified}
              type={type}
              disabled={disabled}
              logo={
                seller?.profilePath
                  ? {
                      uri: `${Config.BASE_URL}/${seller?.profilePath}`,
                    }
                  : EmptyImg
              }
            />
            <BadgesContainer
              handleOpenFlag={onReportStore}
              logoutBottomSheetRef={bottomLogout}
              loggedin={loggedin}
              navigation={navigation}
              id={id}
              setFavoriteSellerMutation={setFavoriteSellerMutation}
              loadingIcon={loadingFavoriteSeller}
              star={star}
              setStar={setStar}
            />
          </View>
          <EntityInformation
            id={id}
            supplierId={storeId}
            title={seller?.name}
            disabled={disabled}
            info={seller?.description}
            time={timeAgo(seller?.createdAt)}
            type={1}
            sellerType={type}
            navigation={navigation}
            loggedin={loggedin}
            guestBottomSheetRef={guestSheetRef}
          />
        </View>
        <View style={styles.bottomSpacing} />
        {/* Info Contents */}
        <View style={styles.topSection}>
          <TopContentSection
            hideViewAll={seller?.offerCount === productData?.offers?.length}
            onNavigate={handleNavigate}
            loading={productIsLoading}
            disabled={disabled}
            title={t('common.top_products')}
            data={productData?.offers}
            renderItem={({ item }: { item: ProductItem }) =>
              renderProducts({
                item,
                sellerName: seller?.name,
                navigation,
                loggedin,
                logoutBottomSheetRef: bottomLogout,
              })
            }
            navigation={navigation}
          />
        </View>
        {/* <View style={styles.bottomSpacing} /> */}
        {/* <View style={styles.topSection}>
          <TopContentSection
            title={t('common.top_services')}
            data={productData?.services}
            renderItem={renderProducts}
            disabled={disabled}
            navigation={navigation}
          />
        </View> */}

        {/* Info Container */}

        <FlatList
          data={info_data}
          renderItem={renderItem}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
        />

        {/* Comments */}

        <View style={styles.commentTitle}>
          <Body.B14 text={t('product.notes')} color={colors.goodBlack} fontWeight={'Bold'} />
        </View>
        {!disabled && (
          <View style={{ flex: 1 }}>
            <CommentStats
              averageRating={reviews?.averageRating ?? 0}
              total_evaluations={reviews?.totalCount}
              total_comments={reviews?.totalComments}
              reviewData={reviews?.ratingCounts}
            />
            {reviews?.reviews?.map((comment: any) => (
              <View key={comment.id}>
                <View style={{ marginBottom: 1 }} />
                <CommentItem
                  updatedClient={comment?.updatedByClient}
                  loadingReview={loadingReviews}
                  id={comment.id}
                  refetchEdit={refetchEdit}
                  user={comment?.user}
                  handleActionMenu={() => {
                    actionMenu(comment)
                    handleCommentEdit(comment.description)
                  }}
                  isCreator={userId === comment?.user?.uid}
                  actionComment={actionComment}
                  handleFlagComment={handleFlagComment}
                  refetchPage={refetchPage}
                  setPage={setPage}
                  replyEdit={replyEdit}
                  scrollViewRef={scrollViewRef}
                  loadingUpdateReview={loadingUpdateReview}
                  name={comment?.user?.lastName + ' ' + comment?.user?.firstName}
                  message={comment.description}
                  date={formatDate(comment?.createdAt, i18next.language)}
                  title={seller?.name}
                  rating={comment.rating}
                  reply={comment.reply}
                />
              </View>
            ))}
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
            {labelComments && !replyEdit && reviews?.reviews?.length > 0 && (
              <View style={styles.footerContainer}>
                <AppButton
                  loading={sellerReviewsLoading}
                  onPress={handleAuthorComment}
                  disabled={reviews?.reviews?.length == 0}
                  text={labelComments}
                  backgroundColor={colors.secondary}
                  style={[
                    styles.commentButton,
                    sellerReviewsLoading
                      ? { backgroundColor: colors.disabled, opacity: 0.7 }
                      : {},
                  ]}
                  textStyle={[
                    styles.commentButtonText,
                    sellerReviewsLoading ? { color: colors.white } : {},
                  ]}
                />
              </View>
            )}
          </View>
        )}
      </ScrollView>
      {replyEdit && (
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
        navigation={navigation}
        bottomSheetRef={bottomSheetRef}
        snapPoints={filterSnapPoints}
      />
      <BottomGuest
        bottomSheetRef={bottomLogout}
        snapPoints={snapPoints}
        navigation={navigation}
        params={route?.params}
      />
      <FlagBottomSheet
        snapPoints={flagsnapPoints}
        bottomSheetRef={FlagbottomSheetRef}
        checked={checked}
        setChecked={setChecked}
        onCloseStore={onCloseReportStore}
        reportStore={reportStore}
      />
      <CommentMenu
        scrollViewRef={scrollViewRef}
        commentInputRef={inputCommentEditRef}
        actionComment={actionComment}
        alertVisible={alertVisible}
        bottomSheetRef={CommentbottomSheetRef}
        snapPoints={snapPointsComment}
        deleteLoading={deleteReviewLoading}
        onDelete={deleteReview}
        handleFlagComment={handleFlagComment}
        hideAlert={hideAlert}
        setReplyEdit={setReplyEdit}
        showAlert={showAlert}
        isCreator={userId === actionComment?.user?.uid}
      />
      <ShareBottomSheet bottomSheetRef={ShareBottomSheetRef} />
      <BottomGuest
        bottomSheetRef={guestSheetRef}
        navigation={navigation}
        snapPoints={snapPoints}
      />
    </>
  )
}

export default StoreDetailScreen
