import { View } from 'react-native'
import colors from '@config/colors'
import { t } from 'i18next'
import SellerInformationRegistrationScreen from '@screens/SellerInformationRegistrationScreen'
import SellerFiscalesInformationRegistrationScreen from '@screens/SellerFiscalesInformationRegistrationScreen'
import { LoginStackParamList } from '@navigation/LoginNav/LoginNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import useSellerRegistrationScreenPresenter from './SellerRegistrationScreen.presenter'
import { SellerTypeEnum } from '@Types/supplier.types'
import { ProgressStep, ProgressSteps } from '@components/Wizard'
import Body from '@components/Text/Body'
import Animated from 'react-native-reanimated'
import ConfirmationEditSeller from './components/ConfirmationEditSeller'
import { exit } from '@utils/general'
export type SellerRegistrationScreenNavigationProp = NativeStackNavigationProp<
  LoginStackParamList,
  'SuccessfulEnterpriseRegistration'
>

interface SellerRegistrationScreenProps {
  type?: SellerTypeEnum
  route: any
  navigation: SellerRegistrationScreenNavigationProp
}

const HeaderEditInformation = ({
  text,
  fromWithinProfile,
}: {
  text: string
  fromWithinProfile: boolean
}) =>
  !fromWithinProfile && (
    <View
      style={{
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        padding: 10,
      }}
    >
      <Body.B16 text={text} fontWeight="Bold" />
    </View>
  )
export default function SellerRegistrationScreen({
  navigation,
  route,
}: Readonly<SellerRegistrationScreenProps>) {
  const type = route.params?.type
  const certify = route.params?.certify
  const editFiscale = route.params?.editFiscale
  const editInfo = route.params?.editInfo
  const chosenFiscale = route.params?.chosenFiscale
  const fromWithinProfile = route?.params?.fromWithinProfile
  const {
    activeStep,
    setActiveStep,
    buttonTextStyle,
    activitiesData,
    activitiesIsLoading,
    activitiesIsSuccess,
    communesData,
    communesIsLoading,
    dirty,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    isValid,
    sellerFieldsTranslationStrings,
    sellerMutationIsLoading,
    setFieldValue,
    touched,
    values,
    previousTextStyle,
    documentUploadIsLoading,
    dirtyFiscale,
    errorsFiscale,
    handleBlurFiscale,
    handleChangeFiscale,
    handleRCInput,
    handleSubmitFiscale,
    isValidFiscale,
    rcFileResult,
    setRcFileResult,
    touchedFiscale,
    translationFields,
    valuesFiscale,
    informationIsValid,
    seller,
    isEnterprise,
    skipSeller,
    setImage,
    image,
    animatedStyle,
    handleBackPress,
    scrollRef,
    setCover,
    cover,
    confirmationEditSellerRef,
    dirtyFiscaleState,
    setDirtyFiscaleState,
  } = useSellerRegistrationScreenPresenter({
    navigation,
    type,
    fromWithinProfile,
    sellerChosenFiscale: chosenFiscale,
    certify,
    editInfo,
  })

  let isInvalidFiscale = true

  if (dirtyFiscale) {
    if (isValidFiscale) {
      isInvalidFiscale = valuesFiscale.RC === '' && seller?.type === SellerTypeEnum.ENTERPRISE
    } else {
      isInvalidFiscale = true
    }
  }
  if (editInfo) {
    return (
      <>
        <View>
          <SellerInformationRegistrationScreen
            certify={certify}
            activitiesData={activitiesData}
            activitiesIsSuccess={activitiesIsSuccess}
            communesData={communesData}
            communesIsLoading={communesIsLoading}
            dirty={dirty}
            errors={errors}
            handleBlur={handleBlur}
            setImage={setImage}
            image={image}
            handleChange={handleChange}
            handleSubmit={() => {
              if (dirty) {
                confirmationEditSellerRef.current?.snapToIndex(0)
              } else {
                exit(navigation)
              }
            }}
            isValid={isValid}
            sellerFieldsTranslationStrings={sellerFieldsTranslationStrings}
            setFieldValue={setFieldValue}
            touched={touched}
            values={values}
            activitiesIsLoading={activitiesIsLoading}
            navigation={navigation}
            type={type}
            editInfo={editInfo}
            sellerMutationIsLoading={sellerMutationIsLoading}
            cover={cover}
            setCover={setCover}
          />
        </View>
        <ConfirmationEditSeller
          bottomSheetRef={confirmationEditSellerRef}
          closeModal={() => confirmationEditSellerRef.current?.close()}
          onConfirm={handleSubmit}
        />
      </>
    )
  }

  if (editFiscale) {
    return (
      <>
        <SellerFiscalesInformationRegistrationScreen
          scrollRef={scrollRef}
          type={type}
          navigation={navigation}
          fromWithinProfile={fromWithinProfile}
          sellerChosenFiscale={chosenFiscale}
          dirty={dirtyFiscale}
          errors={errorsFiscale}
          handleBlur={handleBlurFiscale}
          isLoading={documentUploadIsLoading}
          handleSubmit={() => {
            if (dirtyFiscaleState) {
              confirmationEditSellerRef.current?.snapToIndex(0)
            } else {
              exit(navigation)
            }
          }}
          handleChange={handleChangeFiscale}
          isEnterprise={isEnterprise}
          handleRCInput={handleRCInput}
          isValid={isValidFiscale}
          rcFileResult={rcFileResult}
          setRcFileResult={setRcFileResult}
          touched={touchedFiscale}
          translationFields={translationFields}
          values={valuesFiscale}
          editFiscale={editFiscale}
          onChangeDirtyState={() => setDirtyFiscaleState(true)}
        />
        <ConfirmationEditSeller
          bottomSheetRef={confirmationEditSellerRef}
          closeModal={() => confirmationEditSellerRef.current?.close()}
          onConfirm={handleSubmitFiscale}
        />
      </>
    )
  }
  return (
    <ProgressSteps
      activeStep={activeStep}
      setActiveStep={setActiveStep}
      activeStepIconBorderColor={colors.mainColor}
      completedProgressBarColor={colors.mainColor}
      activeLabelColor={colors.goodDark}
      completedStepIconColor={colors.mainColor}
    >
      <ProgressStep
        label={t('common.informations')}
        nextBtnTextStyle={buttonTextStyle}
        nextBtnText={t('common.next')}
        onNext={handleSubmit}
        errors={!informationIsValid}
        loadingNext={sellerMutationIsLoading}
      >
        <Animated.View style={animatedStyle}>
          <HeaderEditInformation
            text={t('profile.seller_professional_info')}
            fromWithinProfile={fromWithinProfile}
          />
        </Animated.View>
        <SellerInformationRegistrationScreen
          certify={certify}
          sellerMutationIsLoading={sellerMutationIsLoading}
          activitiesData={activitiesData}
          activitiesIsSuccess={activitiesIsSuccess}
          communesData={communesData}
          communesIsLoading={communesIsLoading}
          dirty={dirty}
          errors={errors}
          handleBlur={handleBlur}
          setImage={setImage}
          image={image}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          isValid={isValid}
          sellerFieldsTranslationStrings={sellerFieldsTranslationStrings}
          setFieldValue={setFieldValue}
          touched={touched}
          values={values}
          activitiesIsLoading={activitiesIsLoading}
          navigation={navigation}
          type={type}
          setCover={setCover}
          cover={cover}
        />
      </ProgressStep>
      <ProgressStep
        previousBtnTextStyle={previousTextStyle}
        previousBtnText={t('common.back')}
        nextBtnTextStyle={buttonTextStyle}
        errors={isInvalidFiscale}
        finishBtnText={isEnterprise ? t('common.Register') : t('common.skip')}
        onSubmit={async () => {
          isEnterprise ? handleSubmitFiscale() : skipSeller()
        }}
        onPrevious={() => setActiveStep(0)}
        label={t('common.documents')}
      >
        <HeaderEditInformation
          text={t('profile.seller_fiscale_info')}
          fromWithinProfile={fromWithinProfile}
        />
        <SellerFiscalesInformationRegistrationScreen
          type={type}
          navigation={navigation}
          fromWithinProfile={fromWithinProfile}
          sellerChosenFiscale={chosenFiscale}
          dirty={dirtyFiscale}
          errors={errorsFiscale}
          handleBlur={handleBlurFiscale}
          handleChange={handleChangeFiscale}
          isEnterprise={isEnterprise}
          handleRCInput={handleRCInput}
          isValid={isValidFiscale}
          rcFileResult={rcFileResult}
          setRcFileResult={setRcFileResult}
          touched={touchedFiscale}
          translationFields={translationFields}
          values={valuesFiscale}
          handleSubmit={handleSubmitFiscale}
          isLoading={documentUploadIsLoading}
          handleBackPress={handleBackPress}
        />
      </ProgressStep>
    </ProgressSteps>
  )
}
