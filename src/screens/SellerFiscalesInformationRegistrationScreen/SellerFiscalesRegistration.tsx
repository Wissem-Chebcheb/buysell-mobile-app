import { Platform, ScrollView, Text, View } from 'react-native'
import styles from './style/index'
import AppText from '@components/basic/app_text'
import { t } from 'i18next'
import colors from '@config/colors'
import AppTextInput from '@components/basic/inputs/app_text_input'
import AntDesign from 'react-native-vector-icons/AntDesign'
import SymbolIcon from '@components/symbol_icon'
import AppButton from '@components/basic/buttons/app_button'
import UploadOptionsModal from '@containers/modals/upload_options_modal'
import ModalOverlay from '@containers/modals/modaloverlay/ModalOverlay'
import useSellerFiscalesRegistrationPresenter from './SellerFiscalesRegistration.presenter'
import { SellerTypeEnum } from '@Types/supplier.types'
import DocumentList from './components/DocumentList'
import DeleteFileConfirmationBottomSheet from './components/DeleteConfirmationButtomSheet'
import { FilesFormValues } from '@screens/SellerRegistrationScreen/SellerRegistrationScreen.presenter'
import { FormikErrors, FormikTouched } from 'formik'
import { ChangeEvent, Dispatch, SetStateAction } from 'react'
import PrimaryButton from '@components/basic/buttons/primary_button'
import { logError } from '@utils/firebase'
import { pickDocument, pickImage } from '@utils/general'
import Toast from 'react-native-toast-message'

interface SellerFiscalesRegistrationProps {
  seller_type?: SellerTypeEnum
  fromWithinProfile?: boolean
  sellerChosenFiscale?: boolean
  navigation: any
  scrollRef: React.RefObject<ScrollView>
  handleChange: {
    (e: React.ChangeEvent<any>): void
    <T_1 = string | ChangeEvent<any>>(
      field: T_1
    ): T_1 extends React.ChangeEvent<any> ? void : (e: string | React.ChangeEvent<any>) => void
  }
  handleBlur: {
    (e: React.FocusEvent<any, Element>): void
    <T = any>(fieldOrEvent: T): T extends string ? (e: any) => void : void
  }
  handleSubmit: (e?: React.FormEvent<HTMLFormElement>) => void
  values: FilesFormValues
  errors: FormikErrors<FilesFormValues>
  touched: FormikTouched<FilesFormValues>
  isValid: boolean
  dirty: boolean
  setRcFileResult: Dispatch<SetStateAction<any | undefined>>
  rcFileResult?: any
  handleRCInput: (text: string) => void
  translationFields: any
  isEnterprise: boolean
  editFiscale?: boolean
  isLoading?: boolean
  handleBackPress?: () => void
  onChangeDirtyState: () => void
}

export default function SellerFiscalesRegistration({
  seller_type,
  fromWithinProfile,
  sellerChosenFiscale,
  navigation,
  handleChange,
  handleBlur,
  values,
  errors,
  touched,
  setRcFileResult,
  rcFileResult,
  handleRCInput,
  isEnterprise,
  translationFields,
  editFiscale,
  dirty,
  isValid,
  handleSubmit,
  isLoading,
  handleBackPress,
  scrollRef,
  onChangeDirtyState,
}: Readonly<SellerFiscalesRegistrationProps>) {
  const {
    snapPoints,
    confirmBottomSheetRef,
    handleError,
    open,
    setOpen,
    allowedToEdit,
    documentList,
    sellerDocumentsIsLoading,
    deleteDocumentIsLoading,
    refetchSellerDocuments,
    deleteDocumentMutation,
    deletedDocumentIdState,
    setDeletedDocumentIdState,
  } = useSellerFiscalesRegistrationPresenter({
    navigation,
    seller_type,
    fromWithinProfile,
    sellerChosenFiscale,
  })

  return (
    <>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={[styles.scrollContainer, styles.EnterpriseFiscalesRegistration]}
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.inputsContainer}>
          {isEnterprise && (
            <View style={styles.enterpriseTextWrapper}>
              <AppTextInput
                editable={allowedToEdit}
                icon={<SymbolIcon text="RC" />}
                error={errors.RC && touched.RC ? errors.RC : undefined}
                inputProps={{
                  onChangeText: handleRCInput,
                  onBlur: handleBlur('RC'),
                  value: values.RC,
                  placeholder: t('common.RC_placeholder') + ' | *',
                  placeholderTextColor: colors.goodBlack,
                }}
              />
              <AppText text={t('common.RC_example')} style={styles.enterpriseTextTip} />
            </View>
          )}

          {isEnterprise && (
            <View style={styles.enterpriseTextWrapper}>
              <AppTextInput
                editable={allowedToEdit}
                icon={<SymbolIcon text="NIF" />}
                error={errors.NIF && touched.NIF ? errors.NIF : undefined}
                inputProps={{
                  onChangeText: handleChange('NIF'),
                  onBlur: handleBlur('NIF'),
                  value: values.NIF,
                  placeholder: t('common.NIF_placeholder'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            </View>
          )}

          {isEnterprise && (
            <View style={styles.enterpriseTextWrapper}>
              <AppTextInput
                editable={allowedToEdit}
                icon={<SymbolIcon text="NIS" />}
                error={errors.NIS && touched.NIS ? errors.NIS : undefined}
                inputProps={{
                  onChangeText: handleChange('NIS'),
                  onBlur: handleBlur('NIS'),
                  value: values.NIS,
                  placeholder: t('common.NIS_placeholder'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            </View>
          )}

          {isEnterprise && (
            <View style={styles.enterpriseTextWrapper}>
              <AppTextInput
                editable={allowedToEdit}
                icon={<SymbolIcon text="AI" />}
                error={errors.AI && touched.AI ? errors.AI : undefined}
                inputProps={{
                  onChangeText: handleChange('AI'),
                  onBlur: handleBlur('AI'),
                  value: values.AI,
                  placeholder: t('common.AI_placeholder'),
                  placeholderTextColor: colors.goodBlack,
                }}
              />
            </View>
          )}
          <View style={styles.enterpriseTextWrapper}>
            <AppButton
              disabled={!allowedToEdit}
              text={
                rcFileResult ? rcFileResult?.name ?? '' : t(translationFields.RCFile) + ' | *'
              }
              onPress={() => setOpen(true)}
              textStyle={[
                styles.UploadButtonText,
                {
                  color: rcFileResult ? colors.primary : colors.inputPlaceHolder,
                },
              ]}
              style={[
                styles.UploadButton,
                {
                  borderColor: rcFileResult ? colors.mainColor : colors.inputPlaceHolder,
                },
              ]}
              icon={
                <AntDesign
                  name="upload"
                  size={22}
                  color={rcFileResult ? colors.mainColor : colors.inputPlaceHolder}
                />
              }
            />
            <AppText text={t('common.add_file_tip')} style={styles.enterpriseTextTip} />
          </View>

          <View style={styles.documentListContainer}>
            <DocumentList
              documentList={documentList}
              allowedToEdit={allowedToEdit}
              sellerDocumentsIsLoading={sellerDocumentsIsLoading}
              confirmBottomSheetRef={confirmBottomSheetRef}
              deleteDocumentIdState={deletedDocumentIdState}
              setDeleteDocumentIdState={setDeletedDocumentIdState}
              deleteDocumentIsLoading={deleteDocumentIsLoading}
            />
          </View>
        </View>
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            <AntDesign name="exclamationcircleo" size={15} color={colors.inputPlaceHolder} />
            {' ' + t('common.Informations_fiscales_footer_tip')}
          </Text>
        </View>
        <View style={styles.footerContainer}>
          <PrimaryButton
            style={{ marginTop: 20 }}
            // disabled={dirty ? !isValid : true}
            loading={isLoading}
            onPress={handleSubmit}
            text={t('common.save')}
          />
        </View>
        {!editFiscale && (
          <View style={styles.footerContainer}>
            <PrimaryButton
              style={{
                marginTop: 20,
                backgroundColor: 'white',
                borderColor: colors.mainColor,
                borderWidth: 1,
              }}
              textStyle={{ color: colors.mainColor }}
              // disabled={dirty ? !isValid : true}
              onPress={handleBackPress}
              text={t('common.back')}
            />
          </View>
        )}
      </ScrollView>
      {open && (
        <ModalOverlay
          visible={open}
          close={() => setOpen(false)}
          modalProps={{
            style: {
              backgroundColor: 'transparent',
              justifyContent: 'flex-end',
              alignItems: 'center',
              height: Platform.OS === 'ios' ? 'auto' : '90%',
              width: '100%',
              paddingBottom: 20,
            },
          }}
        >
          <UploadOptionsModal
            // eslint-disable-next-line @typescript-eslint/no-empty-function
            onCameraPress={async () => {}}
            onGalleryPress={async () => {
              try {
                const pickerResult = await pickImage()
                setRcFileResult(pickerResult)
                handleChange('RCFile')(pickerResult.uri)
                setOpen(false)
              } catch (e) {
                logError(e)
                handleError(e)
              }
            }}
            onFilePress={async () => {
              try {
                const pickerResult = await pickDocument()
                setRcFileResult(pickerResult)
                handleChange('RCFile')(pickerResult.uri)
                setOpen(false)
              } catch (e) {
                logError(e)
                handleError(e)
              }
            }}
            close={() => setOpen(false)}
          />
        </ModalOverlay>
      )}
      <DeleteFileConfirmationBottomSheet
        bottomSheetRef={confirmBottomSheetRef}
        deleteButtomSheetRef={confirmBottomSheetRef}
        deleteObjectLoading={deleteDocumentIsLoading}
        deleteMutation={deleteDocumentMutation}
        snapPoints={snapPoints}
        objectId={deletedDocumentIdState}
        refetch={refetchSellerDocuments}
        onRemove={async () => {
          await deleteDocumentMutation({ id: deletedDocumentIdState })
            .unwrap()
            .then(() => {
              onChangeDirtyState()
            })
            .catch((error) => {
              logError(error)
            })
          await refetchSellerDocuments()
          confirmBottomSheetRef?.current?.close()
        }}
      />
    </>
  )
}
