/* eslint-disable @typescript-eslint/no-explicit-any */
import { View, Image, ScrollView } from 'react-native'
import Body from '@components/Text/Body'
import colors from '@config/colors'
import AppButton from '@components/basic/buttons/app_button'

import { SellerStackParamList, StoreSellerDetailProps } from '@Types/global.types'
import styles from './style'
import CommentItem from '@components/CommentItem'
import CommentStats from '@components/CommentStats'
import EntityInformation from '@components/EntityInformation'
import ProfileImgContainer from './components/ProfileImgContainer'
import BadgesContainer from './components/BadgesContainer'
import useStoreSellerDetailPresenter from './StoreSellerDetailScreen.presenter'
import BottomSheet from '@gorhom/bottom-sheet'
import { useMemo, useRef } from 'react'
import AddAdminBottomSheet from './components/AddAdminBottomSheet'
import { timeAgo } from '@utils/format'
import { FlagBottomSheet } from '@components/FlagBottomSheet/FlagBottomSheet'
import CommentMenu from '@components/CommentMenu'
import { t } from 'i18next'
import AppText from '@components/basic/app_text'
import { formatDate } from '@utils/general'
import i18next from 'i18next'

const StoreSellerDetailScreen: React.FC<StoreSellerDetailProps> = ({ navigation }) => {
  const {
    disabled,
    title,
    store,
    picture,
    FlagbottomSheetRef,
    setChecked,
    checked,
    handleFlagComment,
    flagsnapPoints,
    labelComments,
    sellerReviewsLoading,
    handleAuthorComment,
    reviews,
    refetchPage,
    setPage,
    CommentbottomSheetRef,
    snapPointsComment,
    deleteLoading,
    deleteCommentSeller,
    alertVisible,
    hideAlert,
    showAlert,
    replyEdit,
    setReplyEdit,
    actionComment,
    refetchEdit,
    scrollViewRef,
    actionMenu,
    cover,
    isStoreVerified,
    handleEditStore,
  } = useStoreSellerDetailPresenter({ navigation })
  const adminBottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%'], [])

  return (
    <>
      <ScrollView
        ref={scrollViewRef}
        style={styles.mainContainer}
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.profileDetailContainer}>
          <View>
            <Image source={cover} resizeMode="cover" style={styles.coverImg} />
            <ProfileImgContainer
              disabled={disabled}
              logo={picture}
              isStoreVerified={isStoreVerified}
            />
            <BadgesContainer handleEditStore={handleEditStore} />
          </View>
          <EntityInformation
            store={store}
            title={title}
            disabled={disabled}
            info={store?.description}
            sellerType={store.type}
            type={1}
            isSeller={true}
          />
        </View>
        {/* <View style={styles.bottomSpacing} /> */}

        {/* <ModeratorList bottomSheetRef={adminBottomSheetRef} /> */}
        <View style={styles.bottomSpacing} />
        {/* Comments */}

        <View style={styles.commentTitle}>
          <Body.B14 text={t('product.notes')} color={colors.goodBlack} fontWeight={'Bold'} />
        </View>
        {!disabled && (
          <>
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
                  updatedSeller={comment?.updatedBySeller}
                  scrollViewRef={scrollViewRef}
                  replyEdit={replyEdit}
                  actionComment={actionComment}
                  handleFlagComment={handleFlagComment}
                  id={comment?.id}
                  isSeller={true}
                  refetchPage={refetchPage}
                  setPage={setPage}
                  picture={picture}
                  name={comment?.user?.lastName + ' ' + comment?.user?.firstName}
                  message={comment.description}
                  date={formatDate(comment?.updatedAt, i18next.language)}
                  title={title}
                  rating={comment.rating}
                  reply={comment.reply}
                  refetchEdit={refetchEdit}
                  handleActionMenu={() => actionMenu(comment)}
                  isCreator
                />
              </View>
            ))}
            {/* Footer */}
            {labelComments && reviews?.reviews?.length > 0 && (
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
          </>
        )}
      </ScrollView>
      <AddAdminBottomSheet bottomSheetRef={adminBottomSheetRef} snapPoints={snapPoints} />
      <FlagBottomSheet
        snapPoints={flagsnapPoints}
        bottomSheetRef={FlagbottomSheetRef}
        checked={checked}
        setChecked={setChecked}
      />
      <CommentMenu
        scrollViewRef={scrollViewRef}
        actionComment={actionComment}
        isCreator
        isSeller
        alertVisible={alertVisible}
        hideAlert={hideAlert}
        showAlert={showAlert}
        deleteLoading={deleteLoading}
        onDelete={deleteCommentSeller}
        bottomSheetRef={CommentbottomSheetRef}
        snapPoints={snapPointsComment}
        setReplyEdit={setReplyEdit}
        handleFlagComment={handleFlagComment}
      />
    </>
  )
}

export default StoreSellerDetailScreen
