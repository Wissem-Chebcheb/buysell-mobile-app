import { ScrollView } from 'react-native'

import styles from './style'
import colors from '@config/colors'
import { DimWidth } from '@utils/constants'
import FormComponent from './components/FormComponent'
import PictureForm from './components/PictureForm'
import UploadOptionsModal from '@components/containers/modals/upload_options_modal'
import ModalOverlay from '@components/containers/modals/modaloverlay/ModalOverlay'
import ProductDetailScreen from './components/ProductDetailScreen'
import useOffreWizard from './OffreWizard.presenter'
import { ProgressStep, ProgressSteps } from '@components/Wizard'
import PublishBottomSheet from '@components/PublishBottomSheet/PublishBottomSheet'
import RemoveVideoBottomSheet from '@components/RemoveVideoBottomSheet/RemoveVideoBottomSheet'
import TipBottomSheet from './components/TipBottomSheet'
import OfferLimitModal from './components/OfferLimitModal'
import { useMemo } from 'react'
import Header from './components/Header'
const OffreWizard = ({
  navigation,
  data,
  backFromCamera,
  picture,
  isEdit,
  saveData,
}: {
  navigation: any
  data?: any
  backFromCamera?: boolean
  picture?: any
  isEdit?: boolean
  saveData?: boolean
}) => {
  const {
    bottomSheetRef,
    assets,
    thumbIndex,
    setThumbIndex,
    setIsOpen,
    isOpen,
    handleImages,
    selectCamera,
    selectImage,
    removeImage,
    activitiesData,
    categoryDropdownRef,
    subcategoryDropdownRef,
    deliveryDropdownRef,
    hasPersonalDelivery,
    deliveryCompanies,
    deleteDeliveryCompany,
    reset,
    control,
    setValue,
    errors,
    onSubmit,
    watch,
    tags,
    setTags,
    t,
    handleDetail,
    createProductIsLoading,
    activeStep,
    product,
    setActiveStep,
    updateProductIsLoading,
    onPublish,
    productId,
    publishProductLoading,
    PublishBottomSheetRef,
    categories,
    isSeller,
    selectGallery,
    video,
    removeVideo,
    removeLoadingVideo,
    loading,
    RemoveVideoBottomSheetRef,
    handleOpenPublishModal,
    sellerStatus,
    resetField,
    offerLimit,
    handleColoseModal,
    backAction,
  } = useOffreWizard({ navigation, data, backFromCamera, picture, isEdit, saveData })
  const renderForm = () => {
    return (
      <FormComponent
        activitiesData={activitiesData}
        categoryDropdownRef={categoryDropdownRef}
        subcategoryDropdownRef={subcategoryDropdownRef}
        deliveryDropdownRef={deliveryDropdownRef}
        handleSubmit={handleDetail}
        reset={reset}
        control={control}
        setValue={setValue}
        errors={errors}
        onSubmit={onSubmit}
        watch={watch}
        tags={tags}
        setTags={setTags}
        resetField={resetField}
        categories={categories}
        hasPersonalDelivery={hasPersonalDelivery}
        deliveryCompanies={deliveryCompanies}
        deleteDeliveryCompany={deleteDeliveryCompany}
        t={t}
        sellerType={isSeller?.type}
        loadingNext={productId ? updateProductIsLoading : createProductIsLoading}
        navigation={navigation}
      />
    )
  }
  const renderPicture = () => (
    <PictureForm
      bottomSheetRef={bottomSheetRef}
      assets={assets}
      thumbIndex={thumbIndex}
      setThumbIndex={setThumbIndex}
      isOpen={isOpen}
      setOpen={setIsOpen}
      selectCamera={selectCamera}
      handleImages={handleImages}
      loadingNext={loading}
      onPrevious={() => setActiveStep(0)}
      selectImage={selectImage}
      removeImage={removeImage}
      removeVideo={() => RemoveVideoBottomSheetRef.current?.snapToIndex(0)}
      removeImageLoading={updateProductIsLoading}
      video={video}
      productHasVideo={product?.videos?.length > 0}
      isProcessing={product?.videos?.[0]?.isProcessing}
      offerId={productId}
      removeLoadingVideo={removeLoadingVideo}
    />
  )

  const buttonTextStyle = {
    fontSize: 16,
    color: colors.white,
    fontWeight: 'bold',
    padding: 12,
    borderRadius: 8,
    alignSelf: 'stretch',
    width: DimWidth * 0.4,
    textAlign: 'center',
    backgroundColor: colors.mainColor,
    opacity: 1,
  }
  const previousTextStyle = {
    borderColor: colors.mainColor,
    borderWidth: 1,
    fontSize: 16,
    color: colors.mainColor,
    fontWeight: 'bold',
    padding: 10,
    width: DimWidth * 0.4,
    textAlign: 'center',
    borderRadius: 8,
  }
  const snapTip = useMemo(() => ['80%'], [])
  return (
    // <KeyboardAvoidingView behavior="height" enabled={true}>
    //   <View style={styles.MainContainer}>
    <>
      <OfferLimitModal handleClose={handleColoseModal} visible={offerLimit} />
      {!isEdit && <Header onBackPress={backAction} title={t('seller_offers.add_offer')} />}
      <ProgressSteps activeStep={activeStep} setActiveStep={setActiveStep}>
        <ProgressStep
          label="Informations"
          // nextBtnTextStyle={buttonTextStyle}
          // nextBtnText={t('common.next')}
          // onNext={handleDetail}
          // errors={!isValid}
          // loadingNext={productId ? updateProductIsLoading : createProductIsLoading}
        >
          <ScrollView
            style={[styles.scrollContainer]}
            // contentContainerStyle={styles.scrollContainerContent}
            automaticallyAdjustKeyboardInsets
          >
            {renderForm()}
          </ScrollView>
        </ProgressStep>
        <ProgressStep
          nextBtnTextStyle={buttonTextStyle}
          previousBtnTextStyle={previousTextStyle}
          previousBtnText={t('common.back')}
          nextBtnText={t('common.next')}
          onNext={handleImages}
          loadingNext={updateProductIsLoading}
          onPrevious={() => setActiveStep(0)}
          label={t('common.media')}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainerContent}
            style={styles.scrollContainer}
            automaticallyAdjustKeyboardInsets
          >
            {renderPicture()}
          </ScrollView>
        </ProgressStep>
        <ProgressStep
          previousBtnTextStyle={previousTextStyle}
          previousBtnText={t('common.back')}
          nextBtnTextStyle={buttonTextStyle}
          finishBtnText={t('publish.btn1')}
          label={t('common.preview')}
          onPrevious={() => setActiveStep(1)}
          onSubmit={() => PublishBottomSheetRef.current?.snapToIndex(0)}
          loadingNext={publishProductLoading}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainerContent}
            style={styles.scrollContainer}
            automaticallyAdjustKeyboardInsets
          >
            <ProductDetailScreen
              isOverview={true}
              isLimitForSeller={sellerStatus !== 'validated'}
              onPrevious={() => setActiveStep((prev) => prev - 1)}
              handleOpenPublishBottomSheet={handleOpenPublishModal}
              navigation={navigation}
              product={product}
            />
          </ScrollView>
        </ProgressStep>
      </ProgressSteps>
      {isOpen && (
        <ModalOverlay
          visible={isOpen}
          close={() => setIsOpen(false)}
          modalProps={{
            style: styles.modalContainer,
          }}
        >
          <UploadOptionsModal
            isOffre
            typeVisual={isOpen}
            productHasVideo={!!video?.uri}
            onRecordingPress={selectCamera}
            onCameraPress={selectImage}
            onGalleryPress={selectGallery}
            noFile
            noCancel
            close={() => setIsOpen(false)}
          />
        </ModalOverlay>
      )}

      <PublishBottomSheet
        loading={publishProductLoading}
        bottomSheetRef={PublishBottomSheetRef}
        onPublish={onPublish}
      />
      <RemoveVideoBottomSheet
        bottomSheetRef={RemoveVideoBottomSheetRef}
        onRemove={removeVideo}
        loading={removeLoadingVideo}
      />

      <TipBottomSheet bottomSheetRef={bottomSheetRef} snapPoints={snapTip} />
    </>
  )
}

export default OffreWizard
